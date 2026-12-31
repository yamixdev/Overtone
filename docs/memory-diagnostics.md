# Диагностика потребления памяти Overtone

Диагностика доступна по запросу в основном окне приложения. Она не включает профилирование в фоне, не вызывает GC, не сохраняет heap snapshot, не выводит адреса треков, токены или содержимое кэшей и не изменяет настройки.

В DevTools (Console) выполнить:

```javascript
await window.pulsesyncApi.getMemoryDiagnostics()
```

Если renderer runtime ещё не загрузился, низкоуровневые метрики доступны через `window.musicDesktop.app.getMemoryDiagnostics()`. Не добавлять результаты или объекты приложения в глобальные переменные консоли и не держать DevTools открытыми между замерами: они сами влияют на память. Для копирования единственного JSON-результата подойдёт `copy(JSON.stringify(await window.pulsesyncApi.getMemoryDiagnostics(), null, 2))`.

## Интерпретация

| Группа | Единицы и назначение |
|---|---|
| `desktop.main.appMetrics.processes` | Working set и private memory каждого PID в KiB и округлённых MiB. Сопоставлять PID с `windowProcessRoles` (основное окно, вспомогательные окна, DevTools); один PID может иметь несколько ролей. |
| `desktop.renderer`, `desktop.main.process` | Node `nodeMemoryBytes` в байтах; Electron `processMemoryKiB`, V8 `v8HeapKiB` и Blink `blinkKiB` в KiB. ArrayBuffer входит в external. Эти категории нельзя складывать друг с другом. |
| `desktop.rendererResourceUsageBytes` | Blink resource usage основного renderer, когда API доступен. Это не полный объём GPU, декодеров или MediaSource. |
| `runtime.pageEntities` | Число DTO и сериализованный объём artist-cache в байтах (до 16 записей/4 MiB), число незавершённых запросов/подписок. Сериализованный объём не равен retained heap. |
| `runtime.nativeSpriteSymbols` | Число symbols в общем document-local SVG-спрайте (271 для текущей базы). Ноль означает, что он не установлен; внешний SVG остаётся резервным путём. |
| `runtime.audioGraph` | Число отслеживаемых AudioContext/соединений, а не все внутренние нативные аудиобуферы. |
| `runtime.yaspTap` | Режим off/metadata/stream, накопленное число попыток патча и число достижимых JS-обёрток Worker; достижимая обёртка не гарантирует работающий Worker. |
| `desktop.main.nativeAudio` | Текущие статистики источников/предзагрузки и активного WASAPI-хранилища. `capturedInputBytes`/`receivedChunkBytes` — накопленные счётчики в текущих статистиках, не живые байты. `pcmReservedBytes` — виртуальный резерв адресного пространства, `pcmCommittedBytes` — commit backing, `pcmPublishedBytes` — опубликованные PCM-данные. Резерв, commit и опубликованные байты не суммировать. Init view и backing могут описывать одни и те же данные. |
| `desktop.main.taskbar` | Байты удерживаемых encoded cover, готовых thumbnails, подготовленных RGBA и небольших вспомогательных кэшей; текущие лимиты 16/8/12/1 MiB и 256 KiB для масок. Буферы текущего кадра, выполняющиеся запросы, декодирование и libvips учитываются отдельно/не полностью. Sharp `cache()` и `counters()` — собственные показатели библиотеки. |

`null` в метрике означает, что она недоступна на данной платформе или не прочиталась. Показатель `sampledAt` фиксирует время части замера, сбор не атомарен.

## Короткий замер при навигации

В основном окне открой DevTools → Console и выполни блок целиком. Первые 30 секунд переходи между страницами, следующие 30 секунд оставь приложение в покое на исходной странице. Дождись JSON и скопируй результат через контекстное меню. Повтори на второй сборке с тем же маршрутом. Во время этого замера не загружай снимки кучи.

```javascript
await (async () => {
    const rows = [];
    const start = performance.now();
    const readListeners = getEventListeners;
    for (let i = 0; i <= 60; i++) {
        if (i) await new Promise(resolve => setTimeout(resolve, 1000));
        const { runtime, desktop } = await window.pulsesyncApi.getMemoryDiagnostics();
        const renderer = desktop?.renderer;
        const processes = desktop?.main?.appMetrics?.processes ?? [];
        const ui = processes.find(p => p.pid === renderer?.pid);
        const gpu = processes.find(p => p.type === 'GPU');
        const images = desktop?.rendererResourceUsageBytes?.images;
        const { online, offline } = readListeners(window);
        rows.push({
            ms: Math.round(performance.now() - start),
            pid: renderer?.pid, uiMiB: ui?.memory.workingSetSizeMiB,
            peakMiB: ui?.memory.peakWorkingSetSizeMiB, gpuMiB: gpu?.memory.workingSetSizeMiB,
            heapKiB: renderer?.v8HeapKiB?.usedHeapSize,
            buffersBytes: renderer?.nodeMemoryBytes?.arrayBuffers,
            imageBytes: images?.size, liveImageBytes: images?.liveSize,
            responsive: document.querySelectorAll('img[srcset]').length,
            localIcons: document.querySelectorAll('use[href^="#overtone-native-icon-v1-"]').length,
            symbols: runtime.nativeSpriteSymbols,
            online: online?.length ?? 0, offline: offline?.length ?? 0,
        });
    }
    return JSON.stringify(rows);
})()
```

Счётчики DOM охватывают только подключённые элементы основного документа. Число локальных иконок само по себе не исключает загрузку внешнего SVG. Пик относится ко всему времени жизни PID, а короткий скачок может попасть между замерами. Размеры [кэшей Blink](https://www.electronjs.org/docs/latest/api/web-frame#webframegetresourceusage) и рабочий набор процесса GPU не показывают полный объём декодированных изображений или видеопамяти.

Для отдельного прогона открой [Protocol Monitor](https://developer.chrome.com/docs/devtools/protocol-monitor) для основного окна. Отправь `Performance.enable`, затем `Performance.getMetrics` до навигации, на пике и после покоя. В конце отправь `Performance.disable`. Сравни `Documents`, `Frames`, `Nodes` и `ArrayBufferContents`. Последний показывает количество нативных объектов Blink. `buffersBytes` измеряет байты в другом наборе буферов.

В отдельном прогоне сделай три снимка кучи в тех же точках. Сравни `SVGDocumentResource`, пути от `MediaQueryMatcher` к отсоединённым `img` и пути от MobX `Reaction` к старым React Fiber. Для последнего снимка дай отработать отложенной очистке наблюдателей хотя бы 30 секунд. Проверяй удержание одних и тех же объектов по ID и цепочкам ссылок.

## Сравнение до и после

1. Сравнить **одинаковые** установки базы Yandex Music 5.133.2 с одной и той же версией Electron, аккаунтом, настройками качества звука, аудиоустройством и набором дополнений/тем. Не смешивать запуск/установщик/DevTools с рабочими процессами. До и после собрать внешние счётчики Windows; предыдущее приложение не содержит нового API, поэтому сопоставлять его внутренние счётчики только там, где они уже существовали.
2. Дать приложению прогреться 5 минут после запуска, затем снимать в 0/5/15/30/60 минут при одинаковом сценарии, включая 20 переключений треков, не менее 20–50 переходов между артистами/альбомами/плейлистами и возврат назад. Снимать отдельно после 3–5 минут покоя, затем после сворачивания, скрытия в трей и восстановления. Открывать DevTools лишь на время внутреннего замера; внешний baseline снимать до открытия. Не запускать одновременно другие тяжёлые приложения.
3. Повторить минимум 3 раза с одинаковым порядком действий. Отдельно проверить обычное воспроизведение, FLAC, gapless, crossfade, включая быстрый seek и переключения назад/вперёд, WASAPI (включение/выключение во время трека, смена устройства, pause/resume), Мою волну, работу дополнений, тему, мини-плеер, taskbar, RPC, Last.fm и Ynison. Проверять фактическое воспроизведение и визуальные состояния; не делать вывод только из памяти.
4. Для Windows перед внутренним замером получить внешний Working Set/Private Bytes по актуальным PID приложения. Пример PowerShell (подставить PID соответствующего запуска):

```powershell
$ids = @(1234, 5678)
Get-Process -Id $ids -ErrorAction SilentlyContinue |
    Select-Object Id, ProcessName,
      @{n='WorkingSetMiB'; e={[math]::Round($_.WorkingSet64 / 1MB, 1)}},
      @{n='PrivateBytesMiB'; e={[math]::Round($_.PrivateMemorySize64 / 1MB, 1)}}
```

Сумма working set процессов может дважды учитывать общие страницы. Private Bytes — commit, а не обязательно резидентная RAM. Удерживаемая память должна стабилизироваться при повторении одного сценария; кратковременные пики не равнозначны утечке. Фиксировать медиану, диапазон и наклон после прогрева; не складывать отдельные категории с общим использованием процесса.

Для проверки SVG и MobX можно локально сравнить heap snapshot с того же шага сценария, но snapshot сам увеличивает нагрузку. Сырые snapshots не отправлять и не публиковать: в них могут быть личные сведения. Ограничения на аудиокэш и Sharp/libvips менять дополнительно только после A/B с измерением задержек переключения, seek, пропусков и визуального качества.

Ни эта диагностика, ни статические проверки и тесты не являются обещанием добиться 500 MiB во всех условиях.
