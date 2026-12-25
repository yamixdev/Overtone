import type { LinkDevice, LinkSnapshot } from './overtoneLinkState';

type Actions = { takeOver(): void; refresh(): void };
type RenderOptions = { visible: boolean; language: string; positionMs: number };

const translations = {
    ru: {
        label: 'Overtone Link', unknownDevice: 'Неизвестное устройство', local: 'Этот компьютер', track: 'Трек',
        noTrack: 'Нет активного воспроизведения', unavailable: 'Ynison недоступен', disconnected: 'Нет соединения',
        waiting: 'Ожидаем состояние', stale: 'Последние данные', here: 'Играет здесь', playing: 'Сейчас играет',
        paused: 'На паузе', online: 'Онлайн · перенос недоступен', offline: 'Не в сети', ready: 'Доступен для переноса', localUnavailable: 'Перенос недоступен',
        devices: 'Устройства', refresh: 'Обновить отображение', takeOver: 'Продолжить здесь', transferPaused: 'Перенести сюда (на паузе)',
        requesting: 'Ждём подтверждения сервера…', confirming: 'Сервер подтвердил устройство. Ждём плеер…',
        complete: 'Перенос на этот ПК подтверждён', timeout: 'Перенос не подтверждён. Проверьте устройства; дождитесь нового состояния.',
        changed: 'Состояние изменилось. Проверьте текущий трек.', failed: 'Не удалось отправить запрос переноса.',
        unavailableAction: 'Перенос доступен только при свежем состоянии, включённом Ynison Remote и отключённом авто-перехвате.',
        note: 'V1 · другие устройства пока доступны только для наблюдения. Обновление читает последнее полученное состояние.',
        close: 'Закрыть', progress: 'Прогресс воспроизведения',
        types: { WEB: 'Веб-плеер', WEB_DESKTOP: 'Компьютер', ANDROID: 'Android', IOS: 'iOS', SMART_SPEAKER: 'Колонка', WEB_TV: 'Телевизор', ANDROID_TV: 'Android TV', APPLE_TV: 'Apple TV', ANDROID_WEAR: 'Часы' } as Record<string,string>,
    },
    en: {
        label: 'Overtone Link', unknownDevice: 'Unknown device', local: 'This computer', track: 'Track',
        noTrack: 'No active playback', unavailable: 'Ynison unavailable', disconnected: 'Not connected',
        waiting: 'Waiting for playback state', stale: 'Last received state', here: 'Playing here', playing: 'Now playing',
        paused: 'Paused', online: 'Online · handoff unavailable', offline: 'Offline', ready: 'Available for handoff', localUnavailable: 'Handoff unavailable',
        devices: 'Devices', refresh: 'Refresh display', takeOver: 'Continue here', transferPaused: 'Transfer here (paused)',
        requesting: 'Waiting for server confirmation…', confirming: 'Server confirmed the device. Waiting for the player…',
        complete: 'Handoff to this computer confirmed', timeout: 'Transfer not confirmed. Check your devices and wait for fresh state.',
        changed: 'Playback state changed. Check the current track.', failed: 'Could not send the handoff request.',
        unavailableAction: 'Handoff requires fresh state, Ynison Remote enabled, and automatic interception disabled.',
        note: 'V1 · other devices are view-only for now. Refresh reads the last received state.',
        close: 'Close', progress: 'Playback progress',
        types: { WEB: 'Web player', WEB_DESKTOP: 'Computer', ANDROID: 'Android', IOS: 'iOS', SMART_SPEAKER: 'Speaker', WEB_TV: 'TV', ANDROID_TV: 'Android TV', APPLE_TV: 'Apple TV', ANDROID_WEAR: 'Watch' } as Record<string,string>,
    },
};

export const overtoneLinkCss = `
[data-overtone-link] {
    --link-bg: var(--ym-background-color-primary-enabled-popover, #1a1a1a);
    --link-fg: var(--ym-controls-color-primary-text-enabled_variant, #f0f0f0);
    --link-muted: var(--ym-controls-color-primary-text-enabled, #a6a6a6);
    --link-soft: var(--ym-controls-color-secondary-default-enabled, #ffffff12);
    --link-accent: var(--ym-controls-color-primary-default-enabled, #ffee00);
    --link-highlight: color-mix(in srgb, var(--link-accent) 45%, var(--link-fg));
    position: fixed; top: max(42px, calc(var(--ym-spacer-size-xxxl, 36px) + 6px));
    left: 50%; transform: translateX(-50%); z-index: var(--ym-z-index-popover,400);
    width: max-content; max-width: calc(100vw - 24px); pointer-events: none;
    color: var(--link-fg); font: inherit; font-size: 13px;
    -webkit-user-select: none; user-select: none;
}
[data-overtone-link][hidden], [data-overtone-link] [hidden] { display: none !important; }
[data-overtone-link] *, [data-overtone-link] *::before, [data-overtone-link] *::after { box-sizing: border-box; }
[data-overtone-link] button { font: inherit; color: inherit; cursor: pointer; -webkit-app-region: no-drag; }
[data-overtone-link] button:focus-visible { outline: 2px solid var(--link-highlight); outline-offset: 3px; }
[data-overtone-link] button:disabled { cursor: default; opacity: .48; }
.overtone-link-capsule {
    display: flex; align-items: center; gap: 9px; margin: auto; min-width: 124px;
    max-width: min(285px, calc(100vw - 24px)); height: 36px; border-radius: 999px;
    padding: 3px 11px 3px 4px; background: var(--link-bg); color: var(--link-fg);
    border: 1px solid color-mix(in srgb, var(--link-fg) 12%, transparent);
    box-shadow: 0 4px 16px #00000028; pointer-events: auto;
    transition: box-shadow 180ms ease, transform 180ms ease;
}
.overtone-link-capsule:hover { box-shadow: 0 4px 20px #00000043; }
.overtone-link-caption { display: flex; flex-direction: column; min-width: 0; gap: 1px; align-items: start; flex: 1; }
.overtone-link-caption > span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; max-width: 100%; }
.overtone-link-caption > span:first-child { font-size: 11px; font-weight: 650; line-height: 1.15; }
.overtone-link-caption > span:last-child { font-size: 10px; color: var(--link-muted); line-height: 1.15; }
.overtone-link-indicator {
    width: 7px; height: 7px; border-radius: 100%; flex: 0 0 7px; background: var(--link-muted);
    transition: background 180ms ease;
}
[data-overtone-link][data-playing="true"] .overtone-link-indicator { background: var(--link-highlight); box-shadow: 0 0 8px color-mix(in srgb,var(--link-accent) 45%,transparent); }
.overtone-link-chevron { width: 7px; height: 7px; border-right: 1px solid currentColor; border-bottom: 1px solid currentColor; transform: rotate(45deg); opacity: .7; }
.overtone-link-capsule[aria-expanded="true"] .overtone-link-chevron { transform: rotate(225deg); margin-top: 4px; }
.overtone-link-art {
    position: relative; display: grid; place-items: center; flex: 0 0 auto; overflow: hidden;
    width: 26px; height: 26px; border-radius: 9px; background:
    linear-gradient(140deg, color-mix(in srgb,var(--link-accent) 18%,var(--link-bg)), var(--link-soft));
    color: var(--link-fg);
}
.overtone-link-art svg { width: 15px; height: 15px; opacity: .75; }
.overtone-link-art canvas { position: absolute; inset:0; width:100%; height:100%; object-fit:cover; }
.overtone-link-panel {
    width: min(356px, calc(100vw - 24px));
    max-height: calc(100dvh - 100px); overflow: auto; margin: 8px auto 0;
    padding: 15px; border-radius: 24px; background: var(--link-bg); color: var(--link-fg);
    border: 1px solid color-mix(in srgb, var(--link-fg) 10%, transparent);
    box-shadow: 0 14px 48px #00000046; pointer-events: auto; -webkit-app-region: no-drag;
    transform-origin: top center; animation: overtone-link-open 180ms cubic-bezier(.2,.8,.2,1) both;
}
@keyframes overtone-link-open { from { opacity: 0; transform: translateY(-7px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
.overtone-link-heading { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:13px; }
.overtone-link-heading strong { font-size: 14px; letter-spacing: -.015em; }
.overtone-link-version { font-size: 10px; font-weight: 650; color: var(--link-muted); padding: 3px 7px; border-radius: 6px; background: var(--link-soft); margin-left:auto; }
.overtone-link-icon-button { display:grid; place-items:center; width:26px;height:26px;border:0;border-radius:8px;background:var(--link-soft); }
.overtone-link-icon-button:hover { background: color-mix(in srgb,var(--link-fg) 13%,transparent); }
.overtone-link-icon-button svg { width:14px;height:14px; }
.overtone-link-track { display:flex; align-items:center; gap:11px; }
.overtone-link-track .overtone-link-art { width:53px;height:53px;border-radius:12px; }
.overtone-link-track .overtone-link-art svg { width:24px;height:24px; }
.overtone-link-track-info { min-width: 0; flex: 1; }
.overtone-link-track-info strong, .overtone-link-track-info span { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.overtone-link-track-info strong {font-size:15px;letter-spacing:-.02em;line-height:1.35;}
.overtone-link-track-info span {font-size:12px;color:var(--link-muted);margin-top:3px;}
.overtone-link-progress { margin: 11px 0 13px; }
.overtone-link-progress progress { display:block; width:100%; height:3px; border:0;border-radius:999px; overflow:hidden; background:var(--link-soft); appearance:none; }
.overtone-link-progress progress::-webkit-progress-bar { background:var(--link-soft); }
.overtone-link-progress progress::-webkit-progress-value { background:var(--link-highlight); border-radius:999px; transition:width 550ms linear; }
.overtone-link-time { display:flex;justify-content:space-between;color:var(--link-muted);font-size:10px;font-variant-numeric:tabular-nums;margin-top:5px; }
.overtone-link-device-heading { display:flex;align-items:center;justify-content:space-between;color:var(--link-muted);font-size:11px;font-weight:650;margin-bottom:6px; }
.overtone-link-device-list { display:flex;flex-direction:column;gap:4px; max-height:190px;overflow:auto; }
.overtone-link-device { display:flex;align-items:center;gap:9px;padding:8px;border-radius:11px;min-width:0; }
.overtone-link-device[data-active="true"] { background:var(--link-soft); }
.overtone-link-device[data-offline="true"] { opacity:.64; }
.overtone-link-device-icon { display:grid;place-items:center;flex:0 0 32px;width:32px;height:32px;border-radius:9px;background:var(--link-soft); }
.overtone-link-device-icon svg { width:18px;height:18px; }
.overtone-link-device[data-active="true"] .overtone-link-device-icon { color:var(--link-highlight); }
.overtone-link-device-info { display:flex;flex-direction:column;gap:3px;min-width:0;flex:1; }
.overtone-link-device-info strong, .overtone-link-device-info span { white-space:nowrap;overflow:hidden;text-overflow:ellipsis; }
.overtone-link-device-info strong { font-size:12px; font-weight:650; }
.overtone-link-device-info span { font-size:10px;color:var(--link-muted); }
.overtone-link-device-check { color:var(--link-highlight); font-size:14px; }
.overtone-link-action { width:100%;border:0;border-radius:12px;min-height:36px;margin-top:10px;background:var(--link-accent);color:#161616 !important;font-size:12px !important;font-weight:650 !important; }
.overtone-link-action:not(:disabled):hover { filter:brightness(.94); }
.overtone-link-message { margin:9px 0 0;color:var(--link-fg);font-size:11px;line-height:1.45; }
.overtone-link-note { margin:8px 0 0;color:var(--link-muted);font-size:10px;line-height:1.4; }
@media (max-width: 540px) {
    [data-overtone-link] { top: max(38px,calc(var(--ym-spacer-size-xxxl,36px) + 2px)); }
    .overtone-link-capsule { max-width:min(215px,calc(100vw - 24px)); }
    .overtone-link-panel { padding:12px;border-radius:18px; }
}
@media (prefers-reduced-motion: reduce) {
    [data-overtone-link] *, [data-overtone-link] *::before, [data-overtone-link] *::after { animation:none !important;transition:none !important; }
}
`;

function svg(doc: Document, kind: string): SVGSVGElement {
    const element = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    element.setAttribute('viewBox', '0 0 24 24');
    element.setAttribute('fill', 'none');
    element.setAttribute('stroke', 'currentColor');
    element.setAttribute('stroke-width', '1.8');
    element.setAttribute('stroke-linecap', 'round');
    element.setAttribute('stroke-linejoin', 'round');
    element.setAttribute('aria-hidden', 'true');
    const paths: Record<string,string> = {
        desktop: 'M4 5h16v11H4z M8 20h8 M12 16v4',
        phone: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M11 17h2',
        browser: 'M3 5h18v14H3z M3 9h18 M6 7h.1 M9 7h.1',
        speaker: 'M9 3h6a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M9 8h6 M9 16h6',
        refresh: 'M20 6v5h-5 M4 18v-5h5 M4 10a8 8 0 0 1 14-4l2 5 M20 14a8 8 0 0 1-14 4l-2-5',
        close: 'M6 6l12 12 M18 6L6 18',
        wave: 'M3 12h3l3-6 4 12 3-6h5',
    };
    const path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', paths[kind] ?? paths.wave);
    element.append(path);
    return element;
}

function coverKey(value: string) {
    if (!value) return '';
    try {
        const input = /^[\w.-]+\//.test(value) ? 'https://' + value : value;
        const url = new URL(input.replace(/%{2}/g,'100x100'), 'https://music.yandex.ru/');
        if (!['https:','http:'].includes(url.protocol)) return '';
        return url.hostname + url.pathname.replace(/\/\d+x\d+\/?$/, '').replace(/\/$/, '');
    } catch { return ''; }
}
function createArt(doc: Document) {
    const art = doc.createElement('span');
    art.className = 'overtone-link-art';
    art.setAttribute('aria-hidden','true');
    const placeholder = svg(doc,'wave'), canvas = doc.createElement('canvas');
    canvas.width = canvas.height = 96;
    canvas.hidden = true;
    art.append(placeholder, canvas);
    let shown = '', attemptedAt = -Infinity;
    return {
        element: art,
        render(cover: string) {
            const key = coverKey(cover);
            const now = Date.now();
            if (shown === key && (!canvas.hidden || now - attemptedAt < 2000)) return;
            if (shown !== key) { canvas.width = 96; canvas.hidden = true; }
            shown = key; attemptedAt = now;
            if (!key) return;
            // Do not fetch album art. Reuse an already decoded image from the existing interface, or keep the placeholder.
            const image = Array.from(doc.images).slice(0, 300).find(item => item.complete && item.naturalWidth > 0 && coverKey(item.currentSrc || item.src) === key);
            if (!image) return;
            try {
                const ctx=canvas.getContext('2d');
                if (!ctx) return;
                const size=Math.min(image.naturalWidth,image.naturalHeight);
                ctx.clearRect(0,0,96,96);
                ctx.drawImage(image,(image.naturalWidth-size)/2,(image.naturalHeight-size)/2,size,size,0,0,96,96);
                canvas.hidden=false;
            } catch {}
        },
    };
}
function asClock(ms: number) {
    const seconds = Number.isFinite(ms) ? Math.max(0, Math.floor(ms/1000)) : 0;
    return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
}
function deviceIcon(device: LinkDevice) {
    return device.local || device.type === 'WEB_DESKTOP' || device.type.includes('TV') ? 'desktop' :
        device.type === 'WEB' ? 'browser' : device.type === 'SMART_SPEAKER' ? 'speaker' : 'phone';
}
function setText(element: HTMLElement, value: string) {
    if (element.textContent !== value) element.textContent=value;
}

export function createOvertoneLinkView(doc: Document, actions: Actions) {
    const style=doc.createElement('style'); style.textContent=overtoneLinkCss; doc.head.append(style);
    const host=doc.createElement('div'); host.setAttribute('data-overtone-link',''); host.hidden=true;
    const element=<K extends keyof HTMLElementTagNameMap>(tag: K, name?: string) => {
        const node=doc.createElement(tag); if (name) node.className=name; return node;
    };
    const button=element('button','overtone-link-capsule'); button.type='button';
    const compactArt=createArt(doc), caption=element('span','overtone-link-caption'), compactTitle=element('span'), compactStatus=element('span');
    caption.append(compactTitle,compactStatus);
    const indicator=element('span','overtone-link-indicator'), chevron=element('span','overtone-link-chevron');
    indicator.setAttribute('aria-hidden','true'); chevron.setAttribute('aria-hidden','true');
    button.append(compactArt.element,caption,indicator,chevron);
    const panel=element('section','overtone-link-panel'); panel.id='overtone-link-panel';panel.hidden=true;panel.setAttribute('role','dialog');
    button.setAttribute('aria-controls',panel.id);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');
    const header=element('div','overtone-link-heading'), heading=element('strong'), version=element('span','overtone-link-version');
    heading.id='overtone-link-heading';panel.setAttribute('aria-labelledby',heading.id);version.textContent='V1';
    const close=element('button','overtone-link-icon-button');close.type='button';close.append(svg(doc,'close'));header.append(heading,version,close);
    const row=element('div','overtone-link-track'), bigArt=createArt(doc), info=element('div','overtone-link-track-info'), title=element('strong'), subtitle=element('span');
    info.append(title,subtitle);row.append(bigArt.element,info);
    const progressSection=element('div','overtone-link-progress'), progress=element('progress'), time=element('div','overtone-link-time');
    const elapsed=element('span'), duration=element('span');time.append(elapsed,duration);progressSection.append(progress,time);
    const deviceHeading=element('div','overtone-link-device-heading'), deviceLabel=element('span'), refresh=element('button','overtone-link-icon-button');
    refresh.type='button';refresh.setAttribute('data-link-action','refresh');refresh.append(svg(doc,'refresh'));deviceHeading.append(deviceLabel,refresh);
    const list=element('div','overtone-link-device-list');list.setAttribute('role','list');
    const takeOver=element('button','overtone-link-action');takeOver.type='button';takeOver.setAttribute('data-link-action','takeover');
    const message=element('p','overtone-link-message');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
    const note=element('p','overtone-link-note');panel.append(header,row,progressSection,deviceHeading,list,takeOver,message,note);
    host.append(button,panel);doc.body.append(host);
    let open=false,lastDeviceKey='';
    function setOpen(value:boolean, focus=false) {
        open=value&&!host.hidden;panel.hidden=!open;button.setAttribute('aria-expanded',String(open));
        if (focus) (open ? close : button).focus();
    }
    const onOutside=(event:Event)=>{
        if(open && event.target instanceof doc.defaultView!.Node && !host.contains(event.target)) setOpen(false);
    };
    const onKey=(event:KeyboardEvent)=>{
        if (open && event.key==='Escape') {event.preventDefault();event.stopPropagation();setOpen(false,true);}
    };
    button.addEventListener('click',()=>setOpen(!open, true));
    close.addEventListener('click',()=>setOpen(false,true));
    refresh.addEventListener('click',()=>actions.refresh());
    takeOver.addEventListener('click',event=>{if(event.isTrusted&&!takeOver.disabled)actions.takeOver();});
    doc.addEventListener('pointerdown',onOutside,true);host.addEventListener('keydown',onKey);

    return {
        render(snapshot: LinkSnapshot, options: RenderOptions) {
            const lang=options.language.toLowerCase().startsWith('en')?'en':'ru', t=translations[lang];
            host.hidden=!options.visible||!snapshot.enabled;
            if(host.hidden){setOpen(false);compactArt.render('');bigArt.render('');return;}
            const active=snapshot.devices.find(device=>device.active), track=snapshot.track;
            const activeName=active?.local?t.local:active?.title||t.types[active?.type??'']||t.unknownDevice;
            const status=!snapshot.available?t.unavailable:!snapshot.online?t.disconnected:!snapshot.ready?t.waiting:
                !track?(snapshot.activeDeviceId?t.waiting:t.noTrack):snapshot.stale?t.stale:track.paused?t.paused:active?.local?t.here:t.playing;
            host.dataset.playing=String(Boolean(track&&!track.paused&&!snapshot.stale&&snapshot.online));
            setText(compactTitle,track?track.title||t.track:t.label);
            setText(compactStatus,track?(snapshot.stale?t.stale:activeName):status);
            button.setAttribute('aria-label',t.label+': '+status+(track?', '+activeName:''));
            compactArt.render(track?.cover??'');
            setText(heading,t.label);close.setAttribute('aria-label',t.close);close.title=t.close;
            setText(title,track?.title|| (track?t.track:status));
            setText(subtitle,track?(track.artist||activeName):'');
            bigArt.render(track?.cover??'');
            progressSection.hidden=!track;
            if(track){
                progress.max=track.durationMs;progress.value=Math.max(0,Math.min(track.durationMs,options.positionMs));
                progress.setAttribute('aria-label',t.progress);
                setText(elapsed,asClock(progress.value));setText(duration,asClock(track.durationMs));
            }
            setText(deviceLabel,t.devices);refresh.setAttribute('aria-label',t.refresh);refresh.title=t.refresh;
            const deviceKey=JSON.stringify([lang,snapshot.devices,snapshot.canTakeOver,track?.paused,snapshot.stale]);
            if(deviceKey!==lastDeviceKey){
                lastDeviceKey=deviceKey;
                const rows=snapshot.devices.map(device=>{
                    const item=element('div','overtone-link-device'); item.setAttribute('role','listitem');
                    item.dataset.active=String(device.active);item.dataset.offline=String(!device.online);
                    const symbol=element('span','overtone-link-device-icon');symbol.append(svg(doc,deviceIcon(device)));
                    const description=element('span','overtone-link-device-info'), name=element('strong'), state=element('span');
                    setText(name,device.local?t.local:device.title||t.types[device.type]||t.unknownDevice);
                    setText(state,!device.online?t.offline:device.active?(!track?t.waiting:snapshot.stale?t.stale:track.paused?t.paused:t.playing):
                        device.local&&snapshot.canTakeOver?t.ready:device.local?t.localUnavailable:t.online);
                    description.append(name,state);item.append(symbol,description);
                    if(device.active){const check=element('span','overtone-link-device-check');check.setAttribute('aria-hidden','true');check.textContent='✓';item.append(check);}
                    return item;
                });
                list.replaceChildren(...rows);
            }
            takeOver.disabled=!snapshot.canTakeOver;
            setText(takeOver,active?.local?t.here:track?.paused?t.transferPaused:t.takeOver);
            const stateMessage=snapshot.transfer==='idle'?(snapshot.canTakeOver?'':track&&!active?.local?t.unavailableAction:''):
                t[snapshot.transfer];
            setText(message,stateMessage);message.hidden=!stateMessage;
            setText(note,t.note);
        },
        destroy(){
            doc.removeEventListener('pointerdown',onOutside,true);host.removeEventListener('keydown',onKey);
            host.remove();style.remove();
        },
    };
}
