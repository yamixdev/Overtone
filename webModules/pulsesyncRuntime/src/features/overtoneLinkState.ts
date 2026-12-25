export const OVERTONE_LINK_SETTING = 'modSettings.overtoneLink.enabled';
const freshnessMs = 30_000;
const maxPlayingObservationMs = 10 * 60_000;
const transferTimeoutMs = 8_000;
const maxDevices = 100;

export type LinkDevice = { id: string; title: string; type: string; online: boolean; canPlay: boolean; local: boolean; active: boolean };
export type LinkTrack = {
    id: string; albumId: string; title: string; artist: string; cover: string; context: string; progressMs: number;
    durationMs: number; speed: number; paused: boolean; sampledAt: number; observedAt: number;
};
export type LinkTransfer = 'idle' | 'requesting' | 'confirming' | 'complete' | 'timeout' | 'changed' | 'failed';
export type LinkSnapshot = {
    enabled: boolean; available: boolean; online: boolean; ready: boolean; stale: boolean; activeDeviceId: string | null;
    devices: LinkDevice[]; track: LinkTrack | null; transfer: LinkTransfer; canTakeOver: boolean;
    localPlayback?: 'playing' | 'paused';
    handoffBlockReason?: LinkBlockReason;
};
export type LinkBlockReason = 'connecting' | 'local-busy' | 'native-ineligible' | 'unsupported' | 'remote-unavailable';
export type LinkHandoffRequest = { sourceId: string; trackId: string; albumId: string; paused: boolean };
export type LinkLocalState = { trackId: string; albumId?: string; title?: string; artist?: string; cover?: string; durationMs?: number; paused: boolean; ready: boolean; positionMs: number };
export type LinkNativeEvent =
    | { type: 'connection'; online: boolean }
    | { type: 'state'; raw: unknown; ready: boolean; receivedAt?: number }
    | { type: 'request-lost' };
export type LinkNativeSource = {
    localDeviceId: string;
    subscribe(listener: (event: LinkNativeEvent) => void): () => void;
    canTakeOver(): boolean;
    getHandoffBlockReason?(): LinkBlockReason | undefined;
    requestLocal(expected: LinkHandoffRequest): boolean;
    cancelLocal?(): void;
    forgetInitial?(): void;
    alignLocalPosition?(trackId: string, albumId: string, positionMs: number, expectedPaused: boolean): void;
    readLocalState(): LinkLocalState | null;
};
type Version = { writer: string; timestamp: number };
type Clock = {
    now(): number;
    schedule(callback: () => void, delay: number): unknown;
    cancel(handle: unknown): void;
};
const clock: Clock = {
    now: Date.now,
    schedule: (callback, delay) => setTimeout(callback, delay),
    cancel: handle => clearTimeout(handle as ReturnType<typeof setTimeout>),
};

function record(value: unknown): Record<string, unknown> | null {
    return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}
function text(value: unknown, limit = 256) {
    return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}
function number(value: unknown) {
    if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return NaN;
    return Number(value);
}
function version(value: unknown): Version | null {
    const data = record(value);
    const writer = text(data?.device_id);
    const timestamp = number(data?.timestamp_ms);
    return writer && Number.isFinite(timestamp) && timestamp > 0 ? { writer, timestamp } : null;
}
function older(previous: Version | null, incoming: Version | null) {
    return Boolean(previous && incoming && previous.writer === incoming.writer && incoming.timestamp < previous.timestamp);
}
function normalizeDevices(value: unknown[], localId: string, activeId: string | null): LinkDevice[] {
    const devices = new Map<string, LinkDevice>();
    for (const raw of value.slice(0, maxDevices)) {
        const data = record(raw), info = record(data?.info), capabilities = record(data?.capabilities);
        const id = text(info?.device_id);
        if (!id || devices.has(id)) continue;
        devices.set(id, {
            id, title: text(info?.title), type: text(info?.type, 32),
            online: data?.is_offline !== true, canPlay: capabilities?.can_be_player === true,
            local: id === localId, active: id === activeId,
        });
    }
    return [...devices.values()];
}
function trackIdentity(track: LinkTrack | null) {
    return track ? JSON.stringify([track.id, track.albumId]) : null;
}
function normalizeStatus(status: Record<string, unknown>, receivedAt: number) {
    const durationMs = number(status.duration_ms), progressMs = number(status.progress_ms), speed = number(status.playback_speed);
    if (typeof status.paused !== 'boolean' || !Number.isFinite(durationMs) || durationMs <= 0 ||
        !Number.isFinite(progressMs) || progressMs < 0 || !Number.isFinite(speed) || speed <= 0 || speed > 8) return null;
    const stamp = version(status.version)?.timestamp;
    // Sender clocks can be skewed. Use the receive time unless the sample time is plausible for this track.
    const sampledAt = stamp !== undefined && stamp <= receivedAt && receivedAt - stamp <= durationMs / speed + freshnessMs ? stamp : receivedAt;
    return { progressMs: Math.min(durationMs, progressMs), durationMs, speed, paused: status.paused, sampledAt, observedAt: receivedAt };
}

function readCurrentItem(queue: Record<string, unknown>) {
    if (!Array.isArray(queue.playable_list) || queue.playable_list.length > 10_000 ||
        typeof queue.current_playable_index !== 'number' || !Number.isInteger(queue.current_playable_index)) return null;
    const item = record(queue.playable_list[queue.current_playable_index]);
    const id = text(item?.playable_id), context = text(queue.entity_type, 48);

    if (!id || !item) {
        return null;
    }

    return {
        id, albumId: text(item.album_id_optional), title: text(item.title), artist: text(item.artist_name ?? item.artist_title),
        cover: text(item.cover_url_optional, 1024), context: item.playable_type === 'TRACK' ? context : 'UNSUPPORTED',
    };
}

function supportedTrack(track: LinkTrack) {
    // Don't silently replace local uploads, generative radio, video, or unknown queues during a handoff.
    return ['ALBUM', 'ARTIST', 'PLAYLIST', 'RADIO', 'VARIOUS'].includes(track.context) && !track.id.startsWith('generative');
}

function validUntil(track: LinkTrack) {
    // V1 sends changes, not periodic playback heartbeats. A connected, unpaused sample
    // remains useful up to its predicted end, but never indefinitely after a silent socket.
    // A pause is a stable server-owned cursor until a later update or disconnect.
    return track.paused ? Infinity : Math.min(
        track.observedAt + maxPlayingObservationMs,
        track.sampledAt + (track.durationMs - track.progressMs) / track.speed,
    );
}

export function linkPosition(track: LinkTrack, now = Date.now()) {
    const elapsed = track.paused ? 0 : Math.max(0, Math.min(now, validUntil(track)) - track.sampledAt);
    return Math.max(0, Math.min(track.durationMs, track.progressMs + elapsed * track.speed));
}

export function createOvertoneLinkController(time: Clock = clock) {
    let source: LinkNativeSource | null = null, unsubscribe: (() => void) | null = null;
    let preferenceKnown = false, enabled = false, online = false, ready = false, activeId: string | null = null;
    let devices: LinkDevice[] = [], track: LinkTrack | null = null;
    let queueVersion: Version | null = null, statusVersion: Version | null = null;
    let item: ReturnType<typeof readCurrentItem> = null, playback: ReturnType<typeof normalizeStatus> = null;
    let sequence = 0, blockedThrough = -1, generation = 0;
    let transfer: LinkTransfer = 'idle';
    let pending: { sourceId: string; trackKey: string; paused: boolean; positionMs: number; requestedAt: number; speed: number; seekIssued: boolean; timer: unknown } | null = null;
    const listeners = new Set<() => void>();

    function emit() {
        for (const listener of [...listeners]) { try { listener(); } catch { /* Link UI listeners must not interrupt native playback. */ } }
    }
    function finish(result: LinkTransfer, block = false) {
        if (pending) {
            time.cancel(pending.timer);

            try { source?.cancelLocal?.(); } catch { /* The local request may already have settled. */ }
        }
        pending = null;
        transfer = result;
        if (block) blockedThrough = sequence;
    }
    function reset() {
        finish('idle');
        online = false;
        ready = false;
        activeId = null;
        devices = [];
        track = null;
        queueVersion = statusVersion = null;
        item = playback = null;
        sequence = 0;
        blockedThrough = -1;
    }
    function stale() {
        return !online || !ready || !track || time.now() >= validUntil(track);
    }

    function handoffBlockReason(): LinkBlockReason | undefined {
        if (!enabled || !source) {
            return 'native-ineligible';
        }

        if (!online || !ready || stale()) {
            return 'connecting';
        }

        if (!activeId || activeId === source.localDeviceId || pending || sequence <= blockedThrough || !track) {
            return 'remote-unavailable';
        }

        if (!supportedTrack(track)) {
            return 'unsupported';
        }

        const remote = devices.find(device => device.id === activeId);
        const local = devices.find(device => device.local);

        if (!remote?.online || !remote.canPlay || !local?.online || !local.canPlay) {
            return 'remote-unavailable';
        }

        try { return source.canTakeOver() === true ? undefined : source.getHandoffBlockReason?.() ?? 'native-ineligible'; }
        catch { return 'native-ineligible'; }
    }

    function canTakeOver() { return handoffBlockReason() === undefined; }

    function localObservation() {
        try {
            const local = source?.readLocalState();

            return local?.ready && Number.isFinite(local.positionMs) ? local : null;
        } catch { return null; }
    }
    function confirmLocal() {
        if (!pending || transfer !== 'confirming' || !source || activeId !== source.localDeviceId || !track) {
            return;
        }

        const local = localObservation();

        // A server ACK and the right track do not prove the cursor moved. Accept time
        // spent switching devices, but never declare success if a song restarted at zero.
        const elapsed = pending.paused ? 0 : Math.max(0, time.now() - pending.requestedAt) * pending.speed;

        if (!local?.ready || local.trackId !== track.id || !Number.isFinite(local.positionMs) ||
            (track.albumId && local.albumId !== track.albumId) || local.paused !== pending.paused) {
            return;
        }

        const latestPosition = Math.min(track.durationMs, pending.positionMs + elapsed);

        const toleranceMs = pending.paused ? 500 : 2000;
        const tooEarly = local.positionMs < pending.positionMs - toleranceMs;
        const tooLate = local.positionMs > latestPosition + toleranceMs;

        if (!tooEarly && !tooLate) {
            finish('complete');
        } else if ((tooEarly || (pending.paused && tooLate)) && !pending.seekIssued && source.alignLocalPosition) {
            // The native V1 reply may contain progress at the last pause/seek, not at takeover.
            // Correct an early playing cursor or an incorrect paused cursor once after authenticated ownership.
            pending.seekIssued = true;

            try { source.alignLocalPosition(track.id, track.albumId, latestPosition, pending.paused); } catch { /* Wait for actual local confirmation. */ }
        }
    }
    function update(event: LinkNativeEvent) {
        if (event.type === 'connection') {
            if (!event.online) reset();
            online = event.online;
            emit();
            return;
        }
        if (event.type === 'request-lost') {
            if (pending) { finish('failed', true); emit(); }
            return;
        }
        if (!online || !source) return;
        const data = record(event.raw);
        if (!data) return;
        ready = event.ready;
        const previous = activeId;
        if (Object.hasOwn(data, 'active_device_id_optional')) activeId = text(data.active_device_id_optional) || null;
        else if (Array.isArray(data.devices) && record(record(data.player_state)?.player_queue) && record(record(data.player_state)?.status)) activeId = null;
        const ownerChanged = previous !== activeId;
        if (Array.isArray(data.devices)) devices = normalizeDevices(data.devices, source.localDeviceId, activeId);
        else if (ownerChanged) devices = devices.map(device => ({ ...device, active: device.id === activeId }));
        if (ownerChanged) {
            track = null;
            queueVersion = statusVersion = null;
            item = playback = null;

            if (!pending) {
                finish('idle');
            }
        }

        const receivedAt = Number.isFinite(event.receivedAt) ? Math.min(time.now(), event.receivedAt!) : time.now();
        const player = record(data.player_state);
        const queue = record(player?.player_queue), status = record(player?.status);
        if (activeId && (queue || status)) {
            const nextQueue = version(queue?.version), nextStatus = version(status?.version);
            if (!older(queueVersion, nextQueue) && !older(statusVersion, nextStatus)) {
                if (queue) {
                    const nextItem = readCurrentItem(queue);

                    if (!nextItem || (item && (item.id !== nextItem.id || item.albumId !== nextItem.albumId))) {
                        playback = null;
                    }

                    item = nextItem;
                }

                if (status) {
                    playback = normalizeStatus(status, receivedAt);
                }

                const next = item && playback ? { ...item, ...playback } : null;
                // A repeated snapshot must not re-anchor the same position to its later receive time.
                if (next && track && trackIdentity(next) === trackIdentity(track) && statusVersion && nextStatus &&
                    statusVersion.writer === nextStatus.writer && statusVersion.timestamp === nextStatus.timestamp &&
                    next.progressMs === track.progressMs && next.paused === track.paused && next.speed === track.speed)
                    next.sampledAt = track.sampledAt;
                if (queue) queueVersion = nextQueue;
                if (status) statusVersion = nextStatus;
                track = next;

                if (next) {
                    sequence++;
                }
            }
        }

        if (!activeId) {
            track = null;
        }

        if (pending) {
            const key = trackIdentity(track);
            if (activeId !== pending.sourceId && activeId !== source.localDeviceId) finish('changed', true);
            else if (track && key !== pending.trackKey) finish('changed', true);
            else if (activeId === pending.sourceId &&
                (!devices.some(device => device.id === activeId && device.online && device.canPlay) ||
                    (track && track.paused !== pending.paused))) {
                finish('changed', true);
            } else if (activeId === source.localDeviceId && track) {
                transfer = 'confirming';
                confirmLocal();
            }
        }
        emit();
    }
    function unbind() {
        generation++;
        const cleanup = unsubscribe;
        unsubscribe = null;
        try { cleanup?.(); } catch { /* Native detach is best effort. */ } finally { reset(); }
    }
    function bind() {
        if (!enabled || !source) return;
        const scope = ++generation;
        try {
            unsubscribe = source.subscribe(event => {
                if (scope === generation && enabled) update(event);
            });
        } catch { reset(); }
    }

    return {
        attach(native: LinkNativeSource) {
            source?.forgetInitial?.();
            unbind();
            source = native;
            if (preferenceKnown && !enabled) native.forgetInitial?.();
            bind();
            emit();
            return () => {
                if (source !== native) return;
                native.forgetInitial?.();
                unbind();
                source = null;
                emit();
            };
        },
        setEnabled(value: boolean) {
            preferenceKnown = true;
            if (!value) source?.forgetInitial?.();
            if (enabled === value) return;
            enabled = value;
            unbind();
            bind();
            emit();
        },
        subscribe(listener: () => void) {
            listeners.add(listener);
            return () => { listeners.delete(listener); };
        },
        getSnapshot(includeLocalDetails = true): LinkSnapshot {
            let displayTrack = track, localPlayback: LinkSnapshot['localPlayback'];

            if (source && activeId === source.localDeviceId && !pending) {
                const local = includeLocalDetails ? localObservation() : null;

                localPlayback = local ? local.paused ? 'paused' : 'playing' : undefined;

                const sameTrack = track && local?.trackId === track.id && (!track.albumId || local.albumId === track.albumId);
                const now = time.now();

                // Another device may control this PC. Its last-written status is not proof of what our decoder is playing.
                if (sameTrack && track && local) {
                    displayTrack = { ...track, progressMs: Math.max(0, Math.min(track.durationMs, local.positionMs)),
                        paused: local.paused, sampledAt: now, observedAt: now };
                } else if (local?.title && Number.isFinite(local.durationMs) && local.durationMs! > 0) {
                    displayTrack = {
                        id: local.trackId, albumId: local.albumId ?? '', title: local.title,
                        artist: local.artist ?? '', cover: local.cover ?? '', context: 'LOCAL',
                        durationMs: local.durationMs!, progressMs: Math.max(0, Math.min(local.durationMs!, local.positionMs)),
                        paused: local.paused, speed: 1, sampledAt: now, observedAt: now,
                    };
                } else {
                    displayTrack = null;
                }
            }

            const handoffBlock = handoffBlockReason();

            return {
                enabled, available: Boolean(source), online, ready, stale: localPlayback ? !online || !ready : stale(), activeDeviceId: activeId,
                devices: devices.map(device => ({ ...device })), track: displayTrack ? { ...displayTrack } : null,
                transfer, localPlayback, canTakeOver: handoffBlock === undefined, handoffBlockReason: handoffBlock,
            };
        },
        refresh() {
            confirmLocal();
            emit();
        },
        requestLocal() {
            if (!source || !activeId || !track || !canTakeOver()) return false;
            const key = trackIdentity(track)!;
            const timer = time.schedule(() => {
                if (pending?.timer !== timer) return;
                finish('timeout', true);
                emit();
            }, transferTimeoutMs);
            const requestedAt = time.now();

            pending = { sourceId: activeId, trackKey: key, paused: track.paused, positionMs: linkPosition(track, requestedAt),
                requestedAt, speed: track.speed, seekIssued: false, timer };
            transfer = 'requesting';
            let sent = false;

            try { sent = source.requestLocal({ sourceId: activeId, trackId: track.id, albumId: track.albumId, paused: track.paused }); }
            catch { sent = false; }
            if (!sent && pending) finish('failed', true);
            emit();
            return sent && (transfer as LinkTransfer) !== 'failed';
        },
    };
}
type LinkSettings = {
    get(key: string): Promise<unknown>;
    onChange(listener: (key: string, value: unknown) => void): () => void;
};

export function bindOvertoneLinkSetting(settings: LinkSettings, setEnabled: (enabled: boolean) => void, setRemoteOnly?: (enabled: boolean) => void) {
    const remoteOnlyKey = 'modSettings.overtoneLink.remoteOnly';
    let alive = true;
    const changed = new Set<string>();
    const apply = (key: string, value: unknown) => {
        if (key === OVERTONE_LINK_SETTING) {
            setEnabled(value === true);
        } else if (key === remoteOnlyKey) {
            setRemoteOnly?.(value !== false);
        }
    };
    const unsubscribe = settings.onChange((key, value) => {
        if (!alive || (key !== OVERTONE_LINK_SETTING && key !== remoteOnlyKey)) {
            return;
        }

        changed.add(key);
        apply(key, value);
    });

    for (const key of setRemoteOnly ? [remoteOnlyKey, OVERTONE_LINK_SETTING] : [OVERTONE_LINK_SETTING]) {
        const initial = (value: unknown) => {
            if (alive && !changed.has(key)) {
                apply(key, value);
            }
        };

        void settings.get(key).then(initial, () => initial(undefined));
    }

    return () => {
        alive = false;
        unsubscribe();
    };
}
