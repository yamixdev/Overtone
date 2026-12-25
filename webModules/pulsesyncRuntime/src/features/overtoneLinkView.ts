import type { LinkDevice, LinkSnapshot } from './overtoneLinkState';

type Actions = { takeOver(): void; refresh(): void };
type RenderOptions = { visible: boolean; language: string; positionMs: number; remoteOnly?: boolean };

const translations = {
    ru: {
        label: 'Overtone Link',
        devices: 'Устройства',
        unknownDevice: 'Устройство',
        local: 'Этот компьютер',
        track: 'Трек',
        noTrack: 'Нет активного устройства в Ynison',
        missingWeb: 'Браузер не появился в списке устройств Ynison.',
        idleWeb: 'Веб-плеер есть в списке Ynison, но активное устройство не указано.',
        unavailable: 'Ynison недоступен',
        disconnected: 'Нет соединения',
        waiting: 'Ждём данные плеера',
        stale: 'Последние данные',
        here: 'Играет здесь',
        playing: 'Сейчас играет',
        paused: 'На паузе',
        viewOnly: 'Только просмотр',
        offline: 'Не в сети',
        localUnavailable: 'Перенос недоступен',
        refresh: 'Обновить отображение',
        takeOver: 'Продолжить здесь',
        transferPaused: 'Перенести сюда (на паузе)',
        pending: 'Ждём подтверждения',
        unconfirmed: 'Перенос не подтверждён',
        requesting: 'Ждём подтверждения сервера…',
        confirming: 'Сервер подтвердил устройство. Ждём плеер…',
        complete: 'Перенос на этот ПК подтверждён',
        timeout: 'Перенос не подтверждён. Дождитесь обновления или проверьте устройства.',
        changed: 'Состояние изменилось. Проверьте текущий трек.',
        failed: 'Не удалось отправить запрос переноса.',
        unavailableAction: 'Ynison пока не разрешает перенос для этой сессии.',
        connectingAction: 'Подключаем Overtone Link к устройствам…',
        busyAction: 'Поставьте воспроизведение на этом ПК на паузу, затем продолжите с другого устройства.',
        unsupportedAction: 'Этот тип воспроизведения пока нельзя перенести.',
        remoteUnavailableAction: 'Устройство не подтвердило возможность переноса.',
        refreshHint: 'Показать последние полученные данные',
        close: 'Закрыть',
        progress: 'Прогресс воспроизведения',
        types: {
            WEB: 'Веб-плеер',
            WEB_DESKTOP: 'Компьютер',
            ANDROID: 'Android',
            IOS: 'iOS',
            SMART_SPEAKER: 'Колонка',
            WEB_TV: 'Телевизор',
            ANDROID_TV: 'Android TV',
            APPLE_TV: 'Apple TV',
            ANDROID_WEAR: 'Часы',
        } as Record<string, string>,
    },
    en: {
        label: 'Overtone Link',
        devices: 'Devices',
        unknownDevice: 'Device',
        local: 'This computer',
        track: 'Track',
        noTrack: 'No active device reported by Ynison',
        missingWeb: 'Ynison has not listed a web player.',
        idleWeb: 'Ynison lists the web player but reports no active device.',
        unavailable: 'Ynison unavailable',
        disconnected: 'Not connected',
        waiting: 'Waiting for the player',
        stale: 'Last received state',
        here: 'Playing here',
        playing: 'Now playing',
        paused: 'Paused',
        viewOnly: 'View only',
        offline: 'Offline',
        localUnavailable: 'Handoff unavailable',
        refresh: 'Refresh display',
        takeOver: 'Continue here',
        transferPaused: 'Transfer here (paused)',
        pending: 'Waiting for confirmation',
        unconfirmed: 'Handoff not confirmed',
        requesting: 'Waiting for server confirmation…',
        confirming: 'Server confirmed the device. Waiting for the player…',
        complete: 'Handoff to this computer confirmed',
        timeout: 'Transfer not confirmed. Wait for an update or check your devices.',
        changed: 'Playback state changed. Check the current track.',
        failed: 'Could not send the handoff request.',
        unavailableAction: 'Ynison does not currently allow handoff for this session.',
        connectingAction: 'Connecting Overtone Link to your devices…',
        busyAction: 'Pause playback on this computer, then continue from your other device.',
        unsupportedAction: 'This playback type cannot be transferred yet.',
        remoteUnavailableAction: 'The device has not confirmed that handoff is available.',
        refreshHint: 'Show the most recently received state',
        close: 'Close',
        progress: 'Playback progress',
        types: {
            WEB: 'Web player',
            WEB_DESKTOP: 'Computer',
            ANDROID: 'Android',
            IOS: 'iOS',
            SMART_SPEAKER: 'Speaker',
            WEB_TV: 'TV',
            ANDROID_TV: 'Android TV',
            APPLE_TV: 'Apple TV',
            ANDROID_WEAR: 'Watch',
        } as Record<string, string>,
    },
};

// The native PopoverWithActions surface, player text styles and control tokens are shared by both Yandex themes.
export const overtoneLinkCss = `
[data-overtone-link] {
    --link-fg: var(--ym-controls-color-primary-text-enabled_variant, #e6e6e6);
    --link-muted: var(--ym-controls-color-primary-text-enabled, #a6a6a6);
    --link-surface: var(--ym-background-color-primary-enabled-popover, #1a1a1a);
    --link-soft: var(--ym-controls-color-secondary-default-enabled, #ffffff14);
    --link-hover: var(--ym-controls-color-secondary-default-hovered, #ffffff20);
    --link-accent: var(--ym-controls-color-primary-default-enabled, #ffdb4d);
    --link-shadow: 0 .0625rem 1.25rem 0 var(--ym-shadow-menu, #0004);
    position: fixed;
    top: calc(var(--ym-spacer-size-xxxl, 2rem) + var(--ym-spacer-size-xxs, .375rem));
    left: 50%; translate: -50% 0; z-index: var(--ym-z-index-popover, 400);
    max-width: calc(100vw - 1rem); pointer-events: none; user-select: none;
    opacity: 1; transform: translateY(0);
    transition: opacity 160ms ease, transform 160ms ease, display 160ms allow-discrete;
    color: var(--link-fg); font-size: var(--ym-font-size-label-m, .875rem); line-height: var(--ym-font-line-height-label-m, 1.25rem);
    font-family: var(--ym-font-text, inherit);
}
[data-overtone-link][hidden] { opacity: 0; transform: translateY(-.25rem); }
@starting-style { [data-overtone-link]:not([hidden]) { opacity: 0; transform: translateY(-.25rem); } }
[data-overtone-link] *, [data-overtone-link] *::before, [data-overtone-link] *::after { box-sizing: border-box; }
[data-overtone-link][hidden], [data-overtone-link] [hidden] { display: none !important; }
[data-overtone-link] button {
    appearance: none; border: 0; margin: 0; padding: 0; font: inherit; color: inherit; background: none;
    text-align: start; -webkit-app-region: no-drag; cursor: pointer;
}
[data-overtone-link] button:focus-visible { outline: 2px solid var(--link-fg); outline-offset: -2px; }
[data-overtone-link] svg { width: 1.25rem; height: 1.25rem; display: block; flex: none; }
[data-overtone-link] .overtone-link-capsule {
    display: flex; align-items: center; gap: .5rem; pointer-events: auto;
    height: 2rem; max-width: min(16rem, calc(100vw - 1rem)); padding: .25rem .6875rem .25rem .25rem;
    border-radius: var(--ym-radius-size-xxxl, 100px); background: var(--link-surface);
    box-shadow: var(--link-shadow); font-size: var(--ym-font-size-label-s, .8125rem);
    line-height: var(--ym-font-line-height-label-s, 1.125rem); font-weight: var(--ym-font-weight-medium, 500);
}
.overtone-link-capsule:hover .overtone-link-tail, .overtone-link-capsule[aria-expanded=true] .overtone-link-tail { color: var(--link-fg); }
.overtone-link-ellipsis { display: block; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.overtone-link-art {
    flex: none; position: relative; display: grid; place-items: center; overflow: hidden;
    width: 1.5rem; height: 1.5rem; border-radius: 50%; background: var(--link-soft); color: var(--link-muted);
}
.overtone-link-art svg { width: 1rem; height: 1rem; }
.overtone-link-art canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.overtone-link-tail { flex: none; color: var(--link-muted); width: 1rem; display: grid; place-items: center; }
.overtone-link-tail svg { width: 1rem; height: 1rem; transition: transform 160ms ease; }
.overtone-link-meter { height: .75rem; display: flex; align-items: center; gap: 2px; }
.overtone-link-meter i { width: 2px; height: 100%; background: currentColor; border-radius: 2px; transform: scaleY(.4); }
.overtone-link-meter i:nth-child(2) { transform: scaleY(.9); }
.overtone-link-meter i:nth-child(3) { transform: scaleY(.6); }
[data-playing=true] .overtone-link-meter i { animation: overtone-link-meter 1.05s ease-in-out infinite alternate; }
[data-playing=true] .overtone-link-meter i:nth-child(2) { animation-delay: -.72s; }
[data-playing=true] .overtone-link-meter i:nth-child(3) { animation-delay: -.36s; }
@keyframes overtone-link-meter { from { transform: scaleY(.32); } to { transform: scaleY(.95); } }
.overtone-link-capsule[aria-expanded=true] .overtone-link-tail svg { transform: rotate(180deg); }
.overtone-link-capsule[aria-expanded=true] .overtone-link-meter,
.overtone-link-capsule[aria-expanded=false][data-meter=true] .overtone-link-tail svg,
.overtone-link-capsule[data-meter=false] .overtone-link-meter { display: none; }

.overtone-link-panel {
    position: absolute; top: calc(100% + .375rem); left: 50%; translate: -50% 0;
    width: min(20.875rem, calc(100vw - 1rem)); max-height: calc(100dvh - 5.75rem); overflow: auto;
    overscroll-behavior: contain; scrollbar-width: thin; pointer-events: auto; -webkit-app-region: no-drag;
    border-radius: var(--ym-radius-size-xl, 1rem); background: var(--link-surface); box-shadow: var(--link-shadow);
    color: var(--link-fg); opacity: 1; transform: translateY(0);
    transition: opacity 150ms ease, transform 150ms cubic-bezier(.2,.8,.2,1), display 150ms allow-discrete;
}
.overtone-link-panel[hidden] { opacity: 0; transform: translateY(-.25rem); pointer-events: none; }
@starting-style { .overtone-link-panel:not([hidden]) { opacity: 0; transform: translateY(-.25rem); } }
.overtone-link-heading { display: flex; align-items: center; gap: .125rem; padding: .625rem .625rem .125rem 1rem; }
.overtone-link-heading h2 {
    flex: 1; min-width: 0; margin: 0; outline: none; color: inherit; font: inherit;
    font-weight: var(--ym-font-weight-bold, 700); font-size: var(--ym-font-size-label-l, 1rem);
}
[data-overtone-link] .overtone-link-icon-button {
    display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; border-radius: 50%;
    color: var(--link-muted); transition: color 120ms, background-color 120ms;
}
[data-overtone-link] .overtone-link-icon-button:hover { background: var(--link-soft); color: var(--link-fg); }
.overtone-link-icon-button svg { width: 1.125rem; height: 1.125rem; }
.overtone-link-track {
    display: flex; align-items: center; gap: var(--ym-spacer-size-m,.75rem);
    margin: 0 1rem; padding: .625rem 0 .875rem; border-bottom: 1px solid var(--link-soft);
}
.overtone-link-track .overtone-link-art { width: 2.875rem; height: 2.875rem; border-radius: var(--ym-radius-size-m,.5rem); }
.overtone-link-track .overtone-link-art svg { width: 1.5rem; height: 1.5rem; }
.overtone-link-track-info { flex: 1; min-width: 0; }
.overtone-link-track-name, .overtone-link-device-name { font-size: var(--ym-font-size-label-m,.875rem); line-height: var(--ym-font-line-height-label-m,1.25rem); font-weight: var(--ym-font-weight-medium,500); }
.overtone-link-artist, .overtone-link-device-state, .overtone-link-message { color: var(--link-muted); font-size: var(--ym-font-size-label-s,.8125rem); line-height: var(--ym-font-line-height-label-s,1.125rem); }
.overtone-link-progress { display: flex; align-items: center; gap: .5rem; margin-top: .25rem; }
.overtone-link-progress progress { display: block; flex: 1; min-width: 0; height: 2px; border: 0; border-radius: 2px; overflow: hidden; appearance: none; background: var(--link-soft); }
.overtone-link-progress progress::-webkit-progress-bar { background: var(--link-soft); }
.overtone-link-progress progress::-webkit-progress-value { background: var(--link-fg); border-radius: 2px; }
.overtone-link-time { flex: none; font-size: var(--ym-font-size-label-xs,.75rem); color: var(--link-muted); line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; }
.overtone-link-device-list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; padding: .375rem .5rem .5rem; }
.overtone-link-device-body, [data-overtone-link] button.overtone-link-device-body {
    display: flex; align-items: center; gap: .75rem; width: 100%; min-width: 0; min-height: 3.125rem;
    padding: .375rem .5rem; border-radius: var(--ym-radius-size-m,.5rem);
}
.overtone-link-device-body:disabled { cursor: default; }
[data-overtone-link] button.overtone-link-device-body:not(:disabled):hover { background: var(--link-soft); }
.overtone-link-device-icon { flex: none; display: grid; place-items: center; width: 1.75rem; color: var(--link-muted); }
.overtone-link-device-info { flex: 1; min-width: 0; }
.overtone-link-device-state { display: block; }
.overtone-link-mark { flex: none; margin-inline-end: .125rem; display: grid; place-items: center; width: 1.375rem; height: 1.375rem; }
.overtone-link-mark svg { width: 1rem; height: 1rem; }
.overtone-link-device-body:not(:disabled)[data-link-action] .overtone-link-mark { border-radius: 50%; color: var(--ym-controls-color-primary-on_default-enabled,#111); background: var(--link-accent); }
.overtone-link-device[data-offline=true] .overtone-link-device-name { color: var(--link-muted); }
.overtone-link-message { margin: 0 1rem; border-top: 1px solid var(--link-soft); padding: .625rem 0 .75rem; }
@media (prefers-reduced-motion: reduce) {
    [data-overtone-link], [data-overtone-link] *, [data-overtone-link] *::before, [data-overtone-link] *::after { animation: none !important; transition: none !important; }
}
`;

const svgNs = 'http://www.w3.org/2000/svg';
const sprite = {
    web: 'site_xs',
    cast: 'cast_xs',
    refresh: 'reset_xxs',
    close: 'close_xxs',
    check: 'check_xxs',
    next: 'arrowRight_xxs',
    down: 'arrowDown_xxs',
    note: 'note_xs',
};

type Icon = keyof typeof sprite | 'computer' | 'phone' | 'watch';

function icon(doc: Document, kind: Icon) {
    const node = doc.createElementNS(svgNs, 'svg');

    node.setAttribute('aria-hidden', 'true');
    node.setAttribute('focusable', 'false');

    if (kind === 'computer' || kind === 'phone' || kind === 'watch') {
        // The bundled sprite has a browser and Cast symbol but no neutral laptop, phone or watch.
        const path = doc.createElementNS(svgNs, 'path');

        node.setAttribute('viewBox', '0 0 24 24');
        node.setAttribute('fill', 'none');
        node.setAttribute('stroke', 'currentColor');
        node.setAttribute('stroke-width', '1.8');
        node.setAttribute('stroke-linecap', 'round');
        node.setAttribute('stroke-linejoin', 'round');
        path.setAttribute(
            'd',
            kind === 'computer'
                ? 'M4.5 16V5.8a1.3 1.3 0 0 1 1.3-1.3h12.4a1.3 1.3 0 0 1 1.3 1.3V16Zm-2 3h19'
                : kind === 'phone'
                  ? 'M8 3.5h8A1.5 1.5 0 0 1 17.5 5v14a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V5A1.5 1.5 0 0 1 8 3.5Zm3 14.5h2'
                  : 'm9 6 .5-3h5l.5 3m-6 12 .5 3h5l.5-3M8 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z',
        );
        node.append(path);
    } else {
        const use = doc.createElementNS(svgNs, 'use');

        use.setAttribute('href', '/icons/sprite.svg#' + sprite[kind]);
        node.append(use);
    }

    return node;
}

function coverKey(value: string) {
    if (!value) {
        return '';
    }

    try {
        const input = /^[\w.-]+\//.test(value) ? 'https://' + value : value;
        const url = new URL(input.replace(/%{2}/g, '100x100'), 'https://music.yandex.ru/');

        if (!['https:', 'http:'].includes(url.protocol)) {
            return '';
        }

        return url.hostname + url.pathname.replace(/\/\d+x\d+\/?$/, '').replace(/\/$/, '');
    } catch {
        return '';
    }
}

function createArt(doc: Document) {
    const art = doc.createElement('span');

    art.className = 'overtone-link-art';
    art.setAttribute('aria-hidden', 'true');

    const canvas = doc.createElement('canvas');

    canvas.width = canvas.height = 96;
    canvas.hidden = true;
    art.append(icon(doc, 'note'), canvas);

    let shown = '',
        attemptedAt = -Infinity;

    return {
        element: art,
        render(cover: string) {
            const key = coverKey(cover);

            if (!key && !shown) {
                return;
            }

            const now = Date.now();

            if (shown === key && (!canvas.hidden || now - attemptedAt < 2000)) {
                return;
            }

            if (shown !== key) {
                canvas.width = 96;
                canvas.hidden = true;
            }

            shown = key;
            attemptedAt = now;

            if (!key) {
                return;
            }
            // Do not fetch album art. Reuse an already decoded image from the existing interface.

            const image = Array.from(doc.images)
                .slice(0, 300)
                .find(
                    (item) => item.complete && item.naturalWidth > 0 && coverKey(item.currentSrc || item.src) === key,
                );

            if (!image) {
                return;
            }

            try {
                const ctx = canvas.getContext('2d');

                if (!ctx) {
                    return;
                }

                const size = Math.min(image.naturalWidth, image.naturalHeight);

                ctx.drawImage(
                    image,
                    (image.naturalWidth - size) / 2,
                    (image.naturalHeight - size) / 2,
                    size,
                    size,
                    0,
                    0,
                    96,
                    96,
                );
                canvas.hidden = false;
            } catch {}
        },
    };
}

function asClock(ms: number) {
    const seconds = Number.isFinite(ms) ? Math.max(0, Math.floor(ms / 1000)) : 0;

    return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}

function deviceIcon(type: string): Icon {
    if (type === 'WEB') {
        return 'web';
    }

    if (type === 'ANDROID_WEAR') {
        return 'watch';
    }

    if (type === 'ANDROID' || type === 'IOS') {
        return 'phone';
    }

    return type === 'WEB_DESKTOP' ? 'computer' : 'cast';
}

function setText(node: HTMLElement, value: string) {
    if (node.textContent !== value) {
        node.textContent = value;
    }
}

function attr(node: Element, name: string, value: string) {
    if (node.getAttribute(name) !== value) {
        node.setAttribute(name, value);
    }
}

function observationStatus(snapshot: LinkSnapshot, active: LinkDevice | undefined, t: typeof translations.ru) {
    if (!snapshot.available) {
        return t.unavailable;
    }

    if (!snapshot.online) {
        return t.disconnected;
    }

    if (!snapshot.ready) {
        return t.waiting;
    }

    if (snapshot.track && snapshot.stale) {
        return t.stale;
    }

    return snapshot.track && !active?.online ? t.waiting : '';
}

export function createOvertoneLinkView(doc: Document, actions: Actions) {
    function element<K extends keyof HTMLElementTagNameMap>(tag: K, name?: string) {
        const node = doc.createElement(tag);

        if (name) {
            node.className = name;
        }

        return node;
    }

    const ellipsis = (cls: string) => element('span', 'overtone-link-ellipsis ' + cls);
    const style = element('style');

    style.textContent = overtoneLinkCss;
    doc.head.append(style);

    const host = element('div');

    host.setAttribute('data-overtone-link', '');
    host.hidden = true;

    const trigger = element('button', 'overtone-link-capsule');

    trigger.type = 'button';

    const compactArt = createArt(doc),
        caption = ellipsis('overtone-link-caption');
    const tail = element('span', 'overtone-link-tail'),
        meter = element('span', 'overtone-link-meter');

    tail.setAttribute('aria-hidden', 'true');
    meter.append(element('i'), element('i'), element('i'));
    tail.append(meter, icon(doc, 'down'));
    trigger.append(compactArt.element, caption, tail);

    const panel = element('section', 'overtone-link-panel'),
        heading = element('h2');

    panel.id = 'overtone-link-panel';
    heading.id = 'overtone-link-heading';
    panel.hidden = true;
    panel.inert = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-labelledby', heading.id);
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');

    const control = (kind: 'close' | 'refresh') => {
        const btn = element('button', 'overtone-link-icon-button');

        btn.type = 'button';
        btn.append(icon(doc, kind));

        return btn;
    };
    const header = element('div', 'overtone-link-heading'),
        refresh = control('refresh'),
        close = control('close');

    heading.tabIndex = -1;
    refresh.setAttribute('data-link-action', 'refresh');
    header.append(heading, refresh, close);

    const trackRow = element('div', 'overtone-link-track'),
        bigArt = createArt(doc),
        info = element('div', 'overtone-link-track-info');
    const title = ellipsis('overtone-link-track-name'),
        artist = ellipsis('overtone-link-artist');
    const timeline = element('div', 'overtone-link-progress'),
        progress = element('progress'),
        time = element('span', 'overtone-link-time');

    time.setAttribute('aria-hidden', 'true');
    timeline.append(progress, time);
    info.append(title, artist, timeline);
    trackRow.append(bigArt.element, info);

    const list = element('div', 'overtone-link-device-list');

    list.setAttribute('role', 'list');

    const message = element('p', 'overtone-link-message');

    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    message.hidden = true;
    panel.append(header, trackRow, list, message);
    host.append(trigger, panel);
    doc.body.append(host);

    function deviceRow(local: boolean) {
        const row = element('div', 'overtone-link-device');

        row.setAttribute('role', 'listitem');

        const body = element(local ? 'button' : 'div', 'overtone-link-device-body');
        const action = local ? (body as HTMLButtonElement) : undefined;

        if (action) {
            action.type = 'button';
            action.setAttribute('data-link-action', 'takeover');
            action.disabled = true;
            action.addEventListener('click', (event) => {
                if (event.isTrusted && !action.disabled) {
                    actions.takeOver();
                }
            });
        }

        const symbol = element('span', 'overtone-link-device-icon');
        const detail = element('span', 'overtone-link-device-info'),
            name = ellipsis('overtone-link-device-name'),
            state = ellipsis('overtone-link-device-state');
        const mark = element('span', 'overtone-link-mark');

        mark.setAttribute('aria-hidden', 'true');
        detail.append(name, state);
        body.append(symbol, detail, mark);
        row.append(body);

        let lastIcon: Icon | undefined, lastMark: Icon | undefined;

        return {
            row,
            action,
            update(label: string, status: string, kind: Icon, offline: boolean, end?: Icon) {
                setText(name, label);
                setText(state, status);
                attr(name, 'title', label);
                attr(row, 'data-offline', String(offline));

                if (kind !== lastIcon) {
                    symbol.replaceChildren(icon(doc, kind));
                    lastIcon = kind;
                }

                if (end !== lastMark) {
                    mark.replaceChildren(...(end ? [icon(doc, end)] : []));
                    lastMark = end;
                }

                if (mark.hidden !== !end) {
                    mark.hidden = !end;
                }
            },
        };
    }

    const remotes = new Map<string, ReturnType<typeof deviceRow>>(),
        local = deviceRow(true);
    let open = false,
        deviceKey = '',
        lastTransfer: LinkSnapshot['transfer'] = 'idle',
        failureUntil = 0;

    function setOpen(value: boolean, focus = false) {
        open = value && !host.hidden;
        panel.hidden = !open;
        panel.inert = !open;
        trigger.setAttribute('aria-expanded', String(open));

        if (focus) {
            (open ? heading : trigger).focus({ preventScroll: true });
        }
    }

    const outside = (event: Event) => {
        if (open && event.target instanceof doc.defaultView!.Node && !host.contains(event.target)) {
            setOpen(false);
        }
    };
    const keydown = (event: KeyboardEvent) => {
        if (open && event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            setOpen(false, true);
        }
    };
    const focusout = (event: FocusEvent) => {
        if (open && event.relatedTarget instanceof doc.defaultView!.Node && !host.contains(event.relatedTarget)) {
            setOpen(false);
        }
    };

    trigger.addEventListener('click', (event) => setOpen(!open, event.detail === 0));
    close.addEventListener('click', () => setOpen(false, true));
    refresh.addEventListener('click', () => actions.refresh());
    doc.addEventListener('pointerdown', outside, true);
    host.addEventListener('keydown', keydown);
    host.addEventListener('focusout', focusout);

    return {
        render(snapshot: LinkSnapshot, options: RenderOptions) {
            const t = options.language.toLowerCase().startsWith('en') ? translations.en : translations.ru;

            const { track, devices, canTakeOver, transfer } = snapshot;
            const active = devices.find((d) => d.active && d.id === snapshot.activeDeviceId);
            const pending = transfer === 'requesting' || transfer === 'confirming';
            const playingElsewhere = snapshot.available && snapshot.online && snapshot.ready && !snapshot.stale &&
                active?.online && !active.local && Boolean(track);
            const failed = transfer === 'timeout' || transfer === 'failed' || transfer === 'changed';

            if (transfer !== lastTransfer) {
                lastTransfer = transfer;
                failureUntil = failed ? Date.now() + 6000 : 0;
            }

            // An unconfirmed transfer must not silently disappear as though the audio had moved.
            const showFailure = failed && Date.now() < failureUntil;

            host.hidden = !options.visible || !snapshot.enabled ||
                (options.remoteOnly === true && !playingElsewhere && !pending && !showFailure);
            host.inert = host.hidden;

            if (host.hidden) {
                if (open) {
                    setOpen(false);
                }

                compactArt.render('');
                bigArt.render('');

                return;
            }

            const here = Boolean(active?.local);
            const deviceName = (d?: LinkDevice) =>
                d?.local ? t.local : d?.title || t.types[d?.type ?? ''] || t.unknownDevice;
            const unconfirmed = failed && (here || !playingElsewhere);
            const observation = observationStatus(snapshot, active, t);
            const transferLabel = pending ? t.pending : unconfirmed ? t.unconfirmed : '';
            const noTrack = snapshot.localPlayback === 'playing' ? t.here : snapshot.localPlayback === 'paused' ? t.paused : snapshot.activeDeviceId ? t.waiting : t.noTrack;
            const sourceState = track?.paused ? t.paused : here ? t.here : t.playing;
            const status = observation || transferLabel || (track ? sourceState : noTrack);
            const playing = Boolean(track && !track.paused && !observation && !pending && !unconfirmed);

            attr(host, 'data-playing', String(playing));
            attr(trigger, 'data-meter', String(playing));

            const anchorName = track && !observation && !pending && !unconfirmed
                ? track.paused && !here ? deviceName(active) + ' · ' + t.paused : deviceName(active)
                : status;

            setText(caption, anchorName);
            attr(
                trigger,
                'aria-label',
                [t.label, status, track && !observation ? deviceName(active) : ''].filter(Boolean).join(': '),
            );
            attr(trigger, 'title', t.label + ' · ' + (track?.title || anchorName));
            compactArt.render(track?.cover ?? '');
            bigArt.render(track?.cover ?? '');
            setText(heading, t.devices);
            attr(close, 'aria-label', t.close);
            attr(close, 'title', t.close);
            attr(refresh, 'aria-label', t.refresh);
            attr(refresh, 'title', t.refreshHint);
            setText(title, track?.title || (track ? t.track : status));
            attr(title, 'title', title.textContent || '');
            setText(artist, track?.artist || '');
            artist.hidden = !track?.artist;
            timeline.hidden = !track || !(track.durationMs > 0);

            if (track && !timeline.hidden) {
                const position = Math.max(0, Math.min(track.durationMs, options.positionMs));

                if (progress.max !== track.durationMs) {
                    progress.max = track.durationMs;
                }

                if (progress.value !== position) {
                    progress.value = position;
                }

                attr(progress, 'aria-label', t.progress);

                const elapsed = asClock(position),
                    total = asClock(track.durationMs);

                attr(progress, 'aria-valuetext', elapsed + ' / ' + total);
                setText(time, elapsed + ' / ' + total);
            }

            const key = JSON.stringify([
                t.devices,
                devices,
                canTakeOver,
                track ? track.paused : null,
                observation,
                pending,
                unconfirmed,
                snapshot.localPlayback,
            ]);

            if (key !== deviceKey) {
                deviceKey = key;

                const focusedAction = doc.activeElement === local.action;
                const localDevice = devices.find((d) => d.local);
                const canAct =
                    canTakeOver &&
                    Boolean(localDevice?.online && localDevice.canPlay) &&
                    !here &&
                    !observation &&
                    !pending;

                local.action!.disabled = !canAct;

                const actionLabel = track?.paused ? t.transferPaused : t.takeOver;
                let localState = canAct ? actionLabel : t.localUnavailable;

                if (localDevice?.online === false) {
                    localState = t.offline;
                } else if (here && (track || snapshot.localPlayback)) {
                    localState = observation || (track ? sourceState : noTrack);
                }

                local.update(
                    t.local,
                    transferLabel || localState,
                    'computer',
                    localDevice?.online === false,
                    canAct ? 'next' : here && !observation && !pending && !unconfirmed ? 'check' : undefined,
                );

                const remoteIds = new Set(devices.filter((d) => !d.local).map((d) => d.id));

                for (const [id, entry] of remotes) {
                    if (!remoteIds.has(id)) {
                        entry.row.remove();
                        remotes.delete(id);
                    }
                }

                const ordered = [local.row];

                for (const d of devices) {
                    if (d.local) {
                        continue;
                    }

                    let entry = remotes.get(d.id);

                    if (!entry) {
                        entry = deviceRow(false);
                        remotes.set(d.id, entry);
                    }

                    const activeState = observation || (track ? sourceState : t.waiting);
                    const remoteState = d.online ? (d.active ? activeState : t.viewOnly) : t.offline;

                    entry.update(
                        deviceName(d),
                        remoteState,
                        deviceIcon(d.type),
                        !d.online,
                        d.active && !observation && !pending && d.online ? 'check' : undefined,
                    );

                    if (d.active) {
                        ordered.unshift(entry.row);
                    } else {
                        ordered.push(entry.row);
                    }
                }

                for (let i = 0; i < ordered.length; i++) {
                    if (list.children[i] !== ordered[i]) {
                        list.insertBefore(ordered[i], list.children[i] ?? null);
                    }
                }

                if (focusedAction && open) {
                    const target = canAct ? local.action! : heading;

                    if (doc.activeElement !== target) {
                        target.focus({ preventScroll: true });
                    }
                }
            }

            const discovery = !track && !snapshot.activeDeviceId && !observation
                ? devices.some((device) => !device.local && device.type === 'WEB' && device.online) ? t.idleWeb : t.missingWeb
                : '';
            const blocked = snapshot.handoffBlockReason === 'connecting' ? t.connectingAction
                : snapshot.handoffBlockReason === 'local-busy' ? t.busyAction
                : snapshot.handoffBlockReason === 'unsupported' ? t.unsupportedAction
                : snapshot.handoffBlockReason === 'remote-unavailable' ? t.remoteUnavailableAction : t.unavailableAction;
            const feedback =
                transfer !== 'idle'
                    ? t[transfer]
                    : track && !here && !canTakeOver && !observation
                      ? blocked
                      : discovery;

            setText(message, feedback);
            message.hidden = !feedback;
        },
        destroy() {
            doc.removeEventListener('pointerdown', outside, true);
            host.removeEventListener('keydown', keydown);
            host.removeEventListener('focusout', focusout);
            host.remove();
            style.remove();
            remotes.clear();
        },
    };
}
