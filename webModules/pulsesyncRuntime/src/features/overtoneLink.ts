import { bindOvertoneLinkSetting, createOvertoneLinkController, linkPosition, type LinkNativeSource } from './overtoneLinkState';
import { createOvertoneLinkView } from './overtoneLinkView';
import { getNativePlayerRoot, observeNativePlayer } from './nativePlayer';

declare global {
    interface Window {
        __OVERTONE_LINK_REGISTER_NATIVE__?: (source: LinkNativeSource) => () => void;
    }
}

function isFullscreen(model: Record<string, any> | undefined) {
    return Boolean(document.fullscreenElement ||
        model?.fullscreenPlayer?.isOpened || model?.fullscreenPlayer?.modal?.isOpened ||
        model?.fullscreenVideoPlayer?.isOpened || model?.fullscreenVideoPlayer?.modal?.isOpened);
}

export function installOvertoneLink() {
    const settings = window.musicDesktop?.pulsesync.settings;
    if (!settings || window.__OVERTONE_LINK_REGISTER_NATIVE__) return;
    const controller = createOvertoneLinkController();
    let view: ReturnType<typeof createOvertoneLinkView> | undefined;
    let timer: ReturnType<typeof setInterval> | undefined;
    let disposed = false, remoteOnly = true;
    const registerNative = (source: LinkNativeSource) => disposed ? () => {} : controller.attach(source);
    window.__OVERTONE_LINK_REGISTER_NATIVE__ = registerNative;

    const clearView = () => {
        view?.destroy();
        view = undefined;
        clearInterval(timer);
        timer = undefined;
    };
    const render = () => {
        if (disposed) {
            return;
        }

        const snapshot = controller.getSnapshot(!remoteOnly);
        if (!snapshot.enabled) { clearView(); return; }
        // The mini-player has its own renderer. Only the main native player root owns this surface.
        const root = getNativePlayerRoot();
        const visible = Boolean(root && document.visibilityState === 'visible' && !isFullscreen(root.store));
        if (visible && !view) view = createOvertoneLinkView(document, {
            takeOver: () => { controller.requestLocal(); },
            refresh: () => { controller.refresh(); },
        });
        view?.render(snapshot, {
            visible, remoteOnly,
            language: document.documentElement.lang || 'ru',
            positionMs: snapshot.track ? linkPosition(snapshot.track) : 0,
        });
        // No network polling: this clock only advances presentation and checks local readiness after server confirmation.
        timer ??= setInterval(() => {
            if (document.visibilityState === 'visible' || controller.getSnapshot(false).transfer === 'confirming')
                controller.refresh();
        }, 500);
    };
    const unsubscribe = controller.subscribe(render);
    const stopNative = observeNativePlayer(render);
    const stopSetting = bindOvertoneLinkSetting(settings, enabled => controller.setEnabled(enabled), value => { remoteOnly = value; render(); });
    document.addEventListener('visibilitychange', render);
    document.addEventListener('fullscreenchange', render);
    const dispose = () => {
        if (disposed) return;
        disposed = true;
        stopSetting();
        stopNative();
        unsubscribe();
        controller.setEnabled(false);
        clearView();
        document.removeEventListener('visibilitychange', render);
        document.removeEventListener('fullscreenchange', render);
        window.removeEventListener('pagehide', onPageHide);
        if (window.__OVERTONE_LINK_REGISTER_NATIVE__ === registerNative) delete window.__OVERTONE_LINK_REGISTER_NATIVE__;
    };
    const onPageHide = (event: PageTransitionEvent) => { if (!event.persisted) dispose(); };
    window.addEventListener('pagehide', onPageHide);
    return dispose;
}
