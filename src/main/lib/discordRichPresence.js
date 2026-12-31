'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const Logger_js_1 = require('../packages/logger/Logger.js');
const store_js_1 = require('./store.js');
const DiscordRPC = require('@xhayper/discord-rpc');
const discordRichPresenceLogger = new Logger_js_1.Logger('DiscordRichPresence');

class convertableLink {
    constructor(link) {
        this.link = link;
    }

    toString() {
        return this.link;
    }

    toWeb() {
        if (!this.link) return;
        return 'https://music.yandex.ru/' + this.link;
    }

    toApp() {
        if (!this.link) return;
        return 'yandexmusic://' + this.link;
    }
}

const settings = () => store_js_1.get('modSettings.discordRPC') ?? {};

const clientId = settings()?.applicationIDForRPC ?? '1124055337234858005';
const STATUS_DISPLAY_TYPES = {
    0: 0, // Name
    1: 1, // State
    2: 2, // Details
};
const ACTIVE_PLAYBACK_STATUSES = new Set(['playing', 'paused', 'buffering', 'loadingMediaSource', 'seeking']);
const RATE_LIMIT_RETRY_MS = 4000;

let rpc = undefined;
let isReady = false;
let isReconnecting = false;

let afkTimeoutId = undefined;
let reconnectTimeoutId = undefined;
let reconnectRevision = 0;
let connectingRpc = null;
let hasAttemptedConnection = false;
let pausedState = null;
let afkDeadline = null;

let lastPlayingState = undefined;
let lastPlayingStateIsRemote = false;
let lastActivity = undefined;

let activityRevision = 0;
let activityOperationQueue = Promise.resolve();
let pendingActivity;
let activityRetryTimeout;

const tryConnect = async (client) => {
    connectingRpc = client;
    try {
        discordRichPresenceLogger.info('Connecting to Discord...');
        await client.login();
        return rpc === client && (settings().enable ?? true);
    } catch (e) {
        discordRichPresenceLogger.error('Connect error:', e);
        return false;
    } finally {
        if (connectingRpc === client) connectingRpc = null;
    }
};

function getReconnectIntervalMs(rpcSettings) {
    const interval = Number(rpcSettings.reconnectInterval ?? 30);
    return Number.isFinite(interval) && interval > 0 ? interval * 1000 : 0;
}

function stopReconnectLoop() {
    clearTimeout(reconnectTimeoutId);
    reconnectTimeoutId = undefined;
    isReconnecting = false;
    reconnectRevision += 1;
}

function startReconnectLoop() {
    const rpcSettings = settings();
    if (isReconnecting || connectingRpc === rpc || !(rpcSettings.enable ?? true) || !getReconnectIntervalMs(rpcSettings)) {
        return;
    }

    isReconnecting = true;
    const revision = ++reconnectRevision;

    let n = 0;
    discordRichPresenceLogger.info('Reconnecting');

    const reconnectAttempt = async () => {
        if (revision !== reconnectRevision) return;
        reconnectTimeoutId = undefined;
        const nextSettings = settings();
        if (!(nextSettings.enable ?? true) || !getReconnectIntervalMs(nextSettings)) return stopReconnectLoop();
        const previous = rpc;
        rpc = undefined;
        isReady = false;
        activityRevision += 1;
        lastActivity = undefined;
        pendingActivity = undefined;
        clearActivityRetry();
        if (previous) await previous.destroy().catch(() => {});
        if (revision !== reconnectRevision) return;
        const client = initRPC();
        const connected = await tryConnect(client);
        if (revision !== reconnectRevision || rpc !== client) return;

        if (!connected) {
            const currentSettings = settings();
            const reconnectInterval = getReconnectIntervalMs(currentSettings);
            if (!(currentSettings.enable ?? true) || !reconnectInterval) return stopReconnectLoop();
            discordRichPresenceLogger.info(`Reconnect failed (#${++n})`);
            reconnectTimeoutId = setTimeout(reconnectAttempt, reconnectInterval);
        } else {
            discordRichPresenceLogger.info('Reconnect succeeded');
            clearTimeout(reconnectTimeoutId);
            reconnectTimeoutId = undefined;
            isReconnecting = false;
        }
    };

    void reconnectAttempt();
}

const initRPC = () => {
    const client = new DiscordRPC.Client({
        clientId: clientId,
        transport: { type: 'ipc' },
    });
    rpc = client;

    isReady = false;

    client.on('ready', () => {
        if (rpc !== client) return;
        discordRichPresenceLogger.info('Ready');
    });

    client.on('connected', () => {
        if (rpc !== client) return;
        isReady = true;
        discordRichPresenceLogger.info('Connected');
        sendCurrentActivity();
    });

    client.on('disconnected', () => {
        if (rpc !== client) return;
        isReady = false;

        activityRevision += 1;
        lastActivity = undefined;
        pendingActivity = undefined;
        clearActivityRetry();

        discordRichPresenceLogger.info('Disconnected');

        startReconnectLoop();
    });

    client.on('error', (e) => {
        if (rpc !== client) return;
        discordRichPresenceLogger.error('Error', e);
    });

    return client;
};

const states = {
    playing: { icon: 'playing', name: 'Playing' },
    paused: { icon: 'paused', name: 'Paused' },
};

function string2Discord(string) {
    if (!string) return string;

    if (string.length <= 1) {
        string += 'ㅤ';
    }

    if (string.length > 128) {
        string = string.substring(0, 127);
        string += '…';
    }

    return string;
}

function removeTimestampsFromActivity(activity) {
    return { ...activity, startTimestamp: undefined, endTimestamp: undefined };
}

function serializeActivity(activity) {
    return JSON.stringify(activity);
}

// Проверка значительно ли отличаются временные метки.
// Нужно для оценки целесообразности отправки нового SET_ACTIVITY.
function isTimestampsDifferent(activityA, activityB, exact) {
    return ['startTimestamp', 'endTimestamp'].some(
        (key) => (activityA[key] === undefined) !== (activityB[key] === undefined) || Math.abs((activityA[key] ?? 0) - (activityB[key] ?? 0)) >= (exact ? 1 : 750),
    );
}

function compareActivities(newActivity, exactTimestamps) {
    if (!lastActivity) return false;

    return (
        serializeActivity(removeTimestampsFromActivity(newActivity)) === serializeActivity(removeTimestampsFromActivity(lastActivity)) &&
        !isTimestampsDifferent(newActivity, lastActivity, exactTimestamps)
    );
}

const getArtist = (artistsArray) => {
    if (!artistsArray?.[0]?.name) return undefined;

    let artistsLabel = artistsArray[0].name;
    artistsArray.shift();

    artistsArray.forEach((artist) => {
        artistsLabel += ', ' + artist.name;
    });

    return artistsLabel;
};

const fromYnisonState = (ynisonState) => {
    if (!settings().fromYnison) return;

    let partialPlayerState = {};

    const queue = ynisonState?.rawData?.player_state?.player_queue;
    const currentTrackData = queue?.playable_list?.[queue.current_playable_index];

    if (!currentTrackData) return;

    const ynisonStatus = ynisonState?.rawData?.player_state?.status;

    if (typeof ynisonStatus?.paused !== 'boolean') return;

    partialPlayerState.track = {
        title: currentTrackData?.title,
        coverUri: currentTrackData?.cover_url_optional,
        id: currentTrackData?.playable_id,
        ...(currentTrackData.album_id_optional
            ? {
                  albums: [
                      {
                          id: currentTrackData.album_id_optional,
                      },
                  ],
              }
            : undefined),
        durationMs: parseInt(ynisonStatus.duration_ms),
    };

    const progressMs = parseInt(ynisonStatus.progress_ms);

    partialPlayerState.status = ynisonStatus.paused ? 'paused' : 'playing';

    partialPlayerState.devices = ynisonState?.rawData?.devices;

    let currentDevice = undefined;

    ynisonState?.rawData?.devices?.forEach((device) => {
        if (device?.info?.device_id && device?.info?.device_id === ynisonState?.rawData?.active_device_id_optional) {
            currentDevice = device;
        }
    });

    partialPlayerState.currentDevice = currentDevice;

    if (Number.isFinite(progressMs)) {
        partialPlayerState.progress = {
            position: progressMs / 1000,
        };
    }
    partialPlayerState.playbackRate = Number(ynisonStatus.playback_speed);
    partialPlayerState.progressSampledAt = Number(ynisonStatus.version?.timestamp_ms);

    discordRichPresence(partialPlayerState, { remote: true });
};

function enqueueActivityOperation(operationName, operation) {
    activityOperationQueue = activityOperationQueue
        .catch((e) => {
            discordRichPresenceLogger.error('Previous activity operation error:', e);
        })
        .then(async () => {
            try {
                await operation();
            } catch (e) {
                discordRichPresenceLogger.error(`${operationName} error:`, e);
            }
        });

    return activityOperationQueue;
}

function clearActivityRetry() {
    clearTimeout(activityRetryTimeout);
    activityRetryTimeout = undefined;
}

function updateActivity(activityObject) {
    const revision = ++activityRevision;
    if (pendingActivity) {
        pendingActivity.activityObject = activityObject;
        pendingActivity.revision = revision;
        return;
    }

    const update = (pendingActivity = { activityObject, revision });
    void enqueueActivityOperation('updateActivity', async () => {
        if (pendingActivity !== update) return;
        pendingActivity = undefined;
        if (activityRetryTimeout || !isReady || !rpc?.user) return;

        discordRichPresenceLogger.debug('Updating activity:', update.activityObject);
        const client = rpc;
        try {
            await client.user.setActivity(update.activityObject);
        } catch (error) {
            if (rpc === client && isReady && error.code === DiscordRPC.RPC_ERROR_CODE.RATE_LIMITED && lastActivity) {
                activityRetryTimeout = setTimeout(() => {
                    activityRetryTimeout = undefined;
                    lastActivity = undefined;
                    sendCurrentActivity();
                }, RATE_LIMIT_RETRY_MS);
                return;
            }
            if (update.revision === activityRevision) lastActivity = undefined;
            throw error;
        }
    });
}

function getAfkTimeoutMinutes(rpcSettings) {
    const value = Number(rpcSettings.afkTimeout ?? 15);

    return Number.isFinite(value) && value >= 0 ? value : 15;
}

function clearAfkTimer() {
    if (afkTimeoutId) {
        clearTimeout(afkTimeoutId);
        afkTimeoutId = undefined;
    }
    afkDeadline = null;
}

function clearCurrentActivity(reason, { destroyRpc = false } = {}) {
    clearAfkTimer();
    clearActivityRetry();
    pendingActivity = undefined;
    const client = rpc;
    if (destroyRpc) {
        stopReconnectLoop();
        rpc = undefined;
        isReady = false;
        pausedState = null;
        hasAttemptedConnection = false;
    }

    const revision = ++activityRevision;

    lastActivity = undefined;

    discordRichPresenceLogger.info(reason);

    return enqueueActivityOperation('clearActivity', async () => {
        if (!destroyRpc && (revision !== activityRevision || rpc !== client)) return;
        try {
            if (client?.user) await client.user.clearActivity();
        } finally {
            if (destroyRpc && client) await client.destroy();
        }
    });
}

function hasActivePlayback(state) {
    return Boolean(state.track && ACTIVE_PLAYBACK_STATUSES.has(state.status));
}

function sendCurrentActivity({ exactTimestamps = false } = {}) {
    const rpcSettings = settings();
    const isEnabled = rpcSettings.enable ?? true;

    if (!isEnabled) {
        stopReconnectLoop();
        clearAfkTimer();
        pausedState = null;
        hasAttemptedConnection = false;
        if (rpc || lastActivity) void clearCurrentActivity('Clearing activity because Discord RPC is disabled', { destroyRpc: true });
        return;
    }
    if (!lastPlayingState) return;
    if (isReconnecting && !getReconnectIntervalMs(rpcSettings)) stopReconnectLoop();

    if (!hasActivePlayback(lastPlayingState)) {
        pausedState = null;
        clearAfkTimer();
        if (lastActivity) void clearCurrentActivity('Clearing inactive playback');
        return;
    }

    const afkTimeoutMinutes = getAfkTimeoutMinutes(rpcSettings);
    if (lastPlayingState.status === 'paused') {
        if (!pausedState || pausedState.trackId !== lastPlayingState.track?.id) {
            pausedState = { trackId: lastPlayingState.track?.id, startedAt: Date.now() };
        }
        const deadline = pausedState.startedAt + afkTimeoutMinutes * 60 * 1000;
        if (!afkTimeoutMinutes || deadline <= Date.now()) {
            clearAfkTimer();
            if (lastActivity) void clearCurrentActivity('Clearing activity due to inactivity');
            return;
        }
        if (afkDeadline !== deadline) {
            clearAfkTimer();
            afkDeadline = deadline;
            afkTimeoutId = setTimeout(() => {
                afkTimeoutId = undefined;
                sendCurrentActivity();
            }, deadline - Date.now());
        }
    } else {
        pausedState = null;
        clearAfkTimer();
    }

    if (!rpc) {
        if (isReconnecting) return;
        if (hasAttemptedConnection) {
            startReconnectLoop();
            return;
        }
        hasAttemptedConnection = true;
        const client = initRPC();
        void tryConnect(client).then((connected) => {
            if (rpc === client && !connected) startReconnectLoop();
        });
        return;
    }
    if (!isReady) {
        startReconnectLoop();
        return;
    }
    const activityObject = buildActivityObject(lastPlayingState, rpcSettings);

    if (!compareActivities(activityObject, exactTimestamps)) {
        lastActivity = activityObject;
        updateActivity(activityObject);
    }
}

function getPlaybackTimestamps(playingState, isGenerative) {
    const position = playingState.progress?.position;
    if (playingState.status !== 'playing' || !Number.isFinite(position)) return {};

    const duration = playingState.progress?.duration;
    const durationMs = Number.isFinite(duration) && duration > 0 ? duration * 1000 : Number(playingState.track.durationMs);
    const hasDuration = Number.isFinite(durationMs) && durationMs > 0;
    const rate = playingState.playbackRate;
    const speed = Number.isFinite(rate) && rate > 0 ? rate : 1;
    const now = Date.now();
    const sampledAt = playingState.progressSampledAt;
    const anchor = Number.isFinite(sampledAt) && sampledAt > 0 && sampledAt <= now ? sampledAt : now;
    const positionMs = Math.max(0, hasDuration ? Math.min(position * 1000, durationMs) : position * 1000);
    const startTimestamp = Math.round(anchor - positionMs / speed);
    const endTimestamp = !isGenerative && hasDuration ? Math.round(anchor + (durationMs - positionMs) / speed) : undefined;
    return { startTimestamp, endTimestamp };
}

function normalizeArtworkUri(value) {
    if (typeof value !== 'string') return undefined;
    let candidate = value.trim().replace(/%%|%25%25/gi, '400x400');
    if (!candidate || /[\s\\]/.test(candidate) || candidate.startsWith('///')) return undefined;
    if (candidate.startsWith('//')) candidate = 'https:' + candidate;
    else if (!/^[a-z][a-z0-9+.-]*:/i.test(candidate)) candidate = 'https://' + candidate;
    try {
        const uri = new URL(candidate);
        if (!['https:', 'http:'].includes(uri.protocol) || uri.username || uri.password || !uri.hostname.includes('.')) return undefined;
        return uri.href;
    } catch (error) {
        return undefined;
    }
}

function getArtwork(track) {
    if (!track) return undefined;
    const generative = String(track.id ?? '').startsWith('generative');
    const candidates = generative ? [track.imageUrl, track.coverUri] : [track.coverUri, track.imageUrl];
    const album = track.albums?.[0] ?? track.mainAlbum;
    candidates.push(album?.coverUri, album?.imageUrl, track.ogImage, track.cover?.uri, album?.ogImage, album?.cover?.uri);

    const mainAlbum = track.mainAlbum;
    if (mainAlbum && mainAlbum !== album && album.id != null && String(album.id) === String(mainAlbum.id)) {
        candidates.push(mainAlbum.coverUri, mainAlbum.imageUrl, mainAlbum.ogImage, mainAlbum.cover?.uri);
    }
    for (const candidate of candidates) {
        const artwork = normalizeArtworkUri(candidate);
        if (artwork) return artwork;
    }
    return undefined;
}

function sameArtworkIdentity(previous, current) {
    const albumId = (track) => String(track?.albums?.[0]?.id ?? track?.mainAlbum?.id ?? '');
    return previous?.id != null && current?.id != null && String(previous.id) === String(current.id) && albumId(previous) === albumId(current);
}

function buildActivityObject(playingState, rpcSettings) {
    const isGenerative = String(playingState.track.id ?? '').startsWith('generative');

    let title = playingState.track?.title;

    if (playingState.track?.version && (rpcSettings.showVersion ?? true)) {
        title = playingState.track.title + ` (${playingState.track.version})`;
    }

    const artist = getArtist(playingState.track?.artists?.slice());

    let album = playingState.track?.albums?.[0]?.title;

    if (title === album || album === undefined) {
        album = undefined;
    }

    const albumArt = playingState.rpcArtwork;

    const shareTrackPath = new convertableLink(
        playingState.track.albums?.[0]?.id && playingState.track.id ? `album/${playingState.track.albums?.[0]?.id}/track/${playingState.track.id}` : undefined,
    );

    const shareAlbumPath = new convertableLink(playingState.track.albums?.[0]?.id ? `album/${playingState.track.albums?.[0]?.id}` : undefined);

    const shareArtistPath = new convertableLink(playingState.track.artists?.[0]?.id ? `artist/${playingState.track.artists?.[0]?.id}` : undefined);

    let activityObject = {
        type: 2,
        statusDisplayType: STATUS_DISPLAY_TYPES[rpcSettings.statusDisplayType] ?? 0,
        details: string2Discord(title),
        detailsUrl: shareTrackPath.toWeb(),
        state: string2Discord(artist),
        stateUrl: shareArtistPath.toWeb(),
        largeImageKey: albumArt,
        ...getPlaybackTimestamps(playingState, isGenerative),
        instance: false,
    };

    const smallIconMode = rpcSettings.smallIconMode ?? (rpcSettings.showSmallIcon === true ? 'playback' : 'none');
    const playbackBadge = states[playingState.status];
    if (smallIconMode === 'logo') {
        activityObject.smallImageKey = 'logo';
        activityObject.smallImageText = 'Яндекс Музыка';
    } else if (smallIconMode === 'playback' && playbackBadge) {
        activityObject.smallImageKey = playbackBadge.icon;
        activityObject.smallImageText = `${playbackBadge.name} on ${playingState.currentDevice?.info?.type ?? 'DESKTOP'}`;
    }

    if ((rpcSettings.showAlbum ?? true) && album) {
        activityObject.largeImageText = string2Discord(album);

        activityObject.largeImageUrl = shareAlbumPath.toWeb();
    }

    if ((shareTrackPath.toApp() || shareTrackPath.toWeb()) && (rpcSettings.showButtons ?? true)) {
        if (!(rpcSettings.overrideDeepLinksExperiment ?? false)) {
            activityObject.buttons = [
                {
                    label: 'Listen in Yandex Music App',
                    url: shareTrackPath.toApp(),
                },
                {
                    label: 'Listen in Yandex Music Web',
                    url: shareTrackPath.toWeb(),
                },
            ];
        } else {
            activityObject.buttons = [
                {
                    label: 'Listen on Yandex Music',
                    url: shareTrackPath.toWeb(),
                },
            ];
        }
    }

    return activityObject;
}

const discordRichPresence = (playingState, { remote = false, seeked = false } = {}) => {
    if (!remote && lastPlayingStateIsRemote && settings().fromYnison && !hasActivePlayback(playingState)) return;
    const rpcArtwork = getArtwork(playingState.track) ?? (
        hasActivePlayback(playingState) && lastPlayingState && hasActivePlayback(lastPlayingState) &&
        sameArtworkIdentity(lastPlayingState.track, playingState.track) ? lastPlayingState.rpcArtwork : undefined
    );
    lastPlayingStateIsRemote = remote;
    lastPlayingState = { ...playingState, rpcArtwork, progressSampledAt: playingState.progressSampledAt || Date.now() };
    sendCurrentActivity({ exactTimestamps: seeked });
};

function updatePlaybackProgress({ trackId, position, duration, sampledAt }) {
    if (
        settings().enable === false ||
        lastPlayingStateIsRemote ||
        lastPlayingState?.status !== 'playing' ||
        String(lastPlayingState.track?.id ?? '') !== trackId ||
        sampledAt <= lastPlayingState.progressSampledAt
    )
        return;
    lastPlayingState.progress = { position, duration };
    lastPlayingState.progressSampledAt = sampledAt;
    sendCurrentActivity();
}

exports.discordRichPresence = discordRichPresence;
exports.updatePlaybackProgress = updatePlaybackProgress;

exports.fromYnisonState = fromYnisonState;
exports.refreshSettings = sendCurrentActivity;
