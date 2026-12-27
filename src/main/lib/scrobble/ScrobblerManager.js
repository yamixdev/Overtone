'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.ScrobblerManager = void 0;
const Logger_1 = require('../../packages/logger/Logger');
const store_js_1 = require('../store');
const YNISON_METADATA_CACHE_TTL_MS = 60 * 1000;
const YNISON_METADATA_CACHE_LIMIT = 32;
const YNISON_METADATA_TIMEOUT_MS = 15000;

function getPosition({ progress }) {
    const position = typeof progress === 'number' ? progress : progress?.position;
    return Number.isFinite(position) && position >= 0 ? position : null;
}

/**
 * ScrobblerManager is responsible for managing all scrobbler services
 * and distributing playing state events to them.
 */
class ScrobblerManager {
    constructor() {
        this.logger = new Logger_1.Logger('ScrobblerManager');
        this.scrobblers = [];
        this.currentTrackId = null;
        this.currentTrackPlaying = false;
        this.lastProcessedLiked = undefined;
        this.debounceTimeout = null;
        // Track last processed progress (in seconds) for allowing re-scrobble on restart
        this.lastProcessedProgress = null;
        // Track last processed timestamp to avoid immediate duplicates
        this.lastProcessedTime = null;
        this.playbackRevision = 0;
        this.lastPlayId = null;
        this.remoteActive = false;
        this.ynisonMetadataCache = new Map();
    }
    /**
     * Registers a scrobbler service with the manager
     *
     * @param scrobblers The scrobbler service to register
     */
    registerScrobbler(...scrobblers) {
        scrobblers.forEach((scrobbler) => {
            this.logger.info(`Registering scrobbler: ${scrobbler.type}`);
            this.scrobblers.push(scrobbler);
        });
    }
    /**
     * Gets all registered scrobblers
     */
    getScrobblers() {
        return this.scrobblers;
    }
    /**
     * Gets a scrobbler service by type
     *
     * @param type The type of scrobbler service to get
     * @returns The scrobbler service or undefined if not found
     */
    getScrobblerByType(type) {
        return this.scrobblers.find((scrobbler) => scrobbler.type === type);
    }
    invalidatePendingPlayback() {
        ++this.playbackRevision;
        clearTimeout(this.debounceTimeout);
        this.debounceTimeout = null;
        this.remoteActive = false;
        this.lastProcessedTime = null;
    }
    isReplay(state) {
        if (!state.isPlaying || this.currentTrackId !== state.track.id || state.discordPlayback?.seeked) return false;
        const position = getPosition(state);
        if (position === null || position > 3) return false;
        // A fresh Sonata play starts a new listen. Seeking within the same play does not.
        if (this.lastPlayId && state.playId) return this.lastPlayId !== state.playId;
        const duration = state.track.durationMs / 1000;
        return duration >= 30 && this.lastProcessedProgress !== null && this.lastProcessedProgress >= duration - 5;
    }
    handlePlayingState(playingState) {
        if (!playingState?.track || playingState.status?.startsWith('loading')) return;
        // Ynison pauses the local player as part of a remote handoff.
        if (!playingState.isPlaying && this.remoteActive) return;
        const wasRemote = this.remoteActive;
        this.remoteActive = false;
        ++this.playbackRevision;
        clearTimeout(this.debounceTimeout);
        this.debounceTimeout = null;
        if (String(playingState.track.id).startsWith('generative')) return;

        if (!wasRemote && playingState.track.id === this.currentTrackId && this.currentTrackPlaying === playingState.isPlaying) {
            const isLiked = playingState.actionsStore?.isLiked;
            if ((typeof isLiked === 'boolean' && isLiked !== this.lastProcessedLiked) || this.isReplay(playingState)) {
                this.processPlayingState(playingState);
                return;
            }
            if (this.lastProcessedTime !== null && Date.now() - this.lastProcessedTime < 15000) return;
        }

        this.debounceTimeout = setTimeout(() => {
            this.debounceTimeout = null;
            this.processPlayingState(playingState);
        }, ScrobblerManager.DEBOUNCE_DELAY_MS);
    }
    /**
     * Processes a playing state event and distributes it to all enabled scrobblers
     *
     * @param playingState The current playing state
     */
    processPlayingState(playingState) {
        if (!playingState) return;

        const replay = this.isReplay(playingState);
        if (this.currentTrackId !== playingState.track.id || replay) this.lastProcessedLiked = undefined;
        this.lastPlayId = playingState.playId || null;
        this.currentTrackId = playingState.track.id;
        this.currentTrackPlaying = playingState.isPlaying;
        if (typeof playingState.actionsStore?.isLiked === 'boolean') this.lastProcessedLiked = playingState.actionsStore.isLiked;
        // store last processed progress/time for duplicate handling
        this.lastProcessedProgress = getPosition(playingState);
        this.lastProcessedTime = Date.now();

        this.logger.info(`Processing playing state: ${playingState.isPlaying ? 'Playing' : 'Paused'} with status "${playingState.status}" - ${playingState.track.title}`);
        this.scrobblers.filter((scrobbler) => scrobbler.isEnabled()).forEach((scrobbler) => scrobbler.handleEvent(playingState, replay));
    }
    getYnisonTrackMetadata(trackKey) {
        const cached = this.ynisonMetadataCache.get(trackKey);
        if (cached && cached.expiresAt > Date.now()) {
            this.ynisonMetadataCache.delete(trackKey);
            this.ynisonMetadataCache.set(trackKey, cached);
            return cached.promise;
        }

        this.ynisonMetadataCache.delete(trackKey);
        if (this.ynisonMetadataCache.size >= YNISON_METADATA_CACHE_LIMIT) {
            this.ynisonMetadataCache.delete(this.ynisonMetadataCache.keys().next().value);
        }
        const entry = { expiresAt: Date.now() + YNISON_METADATA_CACHE_TTL_MS, promise: null };
        entry.promise = (async () => {
            const res = await fetch(`https://api.music.yandex.net/tracks/${trackKey}`, { signal: AbortSignal.timeout(YNISON_METADATA_TIMEOUT_MS) });
            if (!res.ok) throw new Error(`Failed to fetch track data: ${res.statusText}`);
            const fetchedTrack = (await res.json())?.result?.[0];
            if (!fetchedTrack) throw new Error('Failed to decode track data');
            entry.expiresAt = Date.now() + YNISON_METADATA_CACHE_TTL_MS;
            return fetchedTrack;
        })().catch((error) => {
            if (this.ynisonMetadataCache.get(trackKey) === entry) this.ynisonMetadataCache.delete(trackKey);
            throw error;
        });
        this.ynisonMetadataCache.set(trackKey, entry);
        return entry.promise;
    }

    async handlePlayingStateFromYnison(ynisonState) {
        if (!ynisonState || store_js_1.get('modSettings.scrobblers.lastfm.fromYnison') === false) return;
        const { rawData, localDeviceId } = ynisonState;
        if (localDeviceId && rawData?.active_device_id_optional === localDeviceId) {
            ++this.playbackRevision;
            this.remoteActive = false;
            return;
        }
        const queue = rawData?.player_state?.player_queue;
        const currentTrackData = queue?.playable_list?.[queue.current_playable_index];
        const status = rawData?.player_state?.status;
        if (!currentTrackData?.playable_id || typeof status?.paused !== 'boolean') return;
        const revision = ++this.playbackRevision;
        clearTimeout(this.debounceTimeout);
        this.debounceTimeout = null;
        this.remoteActive = !status.paused;

        let fetchedTrack;
        try {
            fetchedTrack = await this.getYnisonTrackMetadata(`${currentTrackData.playable_id}:${currentTrackData.album_id_optional ?? ''}`);
        } catch (error) {
            if (revision === this.playbackRevision) {
                this.remoteActive = false;
                this.logger.warn('Failed to load Ynison track metadata:', error.message);
            }
            return;
        }
        if (revision !== this.playbackRevision || store_js_1.get('modSettings.scrobblers.lastfm.fromYnison') === false) return;
        this.processPlayingState({
            track: structuredClone(fetchedTrack),
            progress: Number(status.progress_ms) / 1000,
            status: status.paused ? 'paused' : 'playing',
            isPlaying: !status.paused,
            devices: rawData.devices,
            currentDevice: rawData.devices?.find((device) => device?.info?.device_id && device.info.device_id === rawData.active_device_id_optional),
        });
    }
}
exports.ScrobblerManager = ScrobblerManager;
ScrobblerManager.DEBOUNCE_DELAY_MS = 1500;
