'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.LastFmScrobbler = void 0;
const electron_1 = require('electron');
const Logger_1 = require('../../../../packages/logger/Logger');
const store_js_1 = require('../../../store');
const events_js_1 = require('../../../../events');
const electron_store_1 = require('electron-store');
const trackInfo_1 = require('./utils/trackInfo');
const LastFmApi_1 = require('./api/LastFmApi');
const scrobblerTypeEnum_1 = require('../../constants/scrobblerTypeEnum');
const node_path_1 = require('node:path');
const node_fs_1 = require('node:fs');
const env_paths_1 = require('env-paths');

// Last.fm requires access granted to the API key owner for optional profile/track/like methods.
function isRestrictedOptionalMethod(error) {
    return error?.status === 403 || /\bpro\b|(?:method|api key).*(?:not allowed|not available|restricted|not authorized)|(?:requires|need).*subscription/i.test(error?.message ?? '');
}
class LastFmScrobbler {
    /* #endregion */
    constructor(apiKey, sharedSecret, baseUrl) {
        this.type = scrobblerTypeEnum_1.ScrobblerTypeEnum.LastFm;
        this.logger = new Logger_1.Logger('LastFmScrobbler');
        this.SESSION_STORE_KEY = 'session';
        this.SESSION_MIGRATED_KEY = 'legacySessionMigrationCompleted';
        this.store = new electron_store_1.default({
            name: 'lastfm',
            encryptionKey: 'lastfm-session-key',
        });
        this.migrateLegacySessionStore();
        /* #region Current track state */
        this.currentTrack = null;
        this.currentTrackStartTime = null;
        this.currentTrackPlayedTime = 0;
        this.nowPlayingLastFmTrack = null;
        this.currentPlayingState = null;
        this.trackRevision = 0;
        this.nowPlayingRequested = false;
        this.nowPlayingCompleted = false;
        this.likeLookupInFlight = null;
        this.nextLikeLookupAt = 0;
        this.likeAccess = 'unknown';
        this.likeSyncInFlight = null;
        this.API_KEY = apiKey;
        this.api = new LastFmApi_1.LastFmApi(this.API_KEY, sharedSecret, baseUrl, () => this.getStoredSession());
    }
    migrateLegacySessionStore() {
        if (this.store.get(this.SESSION_MIGRATED_KEY)) return;
        const currentSession = this.store.get(this.SESSION_STORE_KEY);
        if (currentSession?.key) {
            this.store.set(this.SESSION_MIGRATED_KEY, true);
            return;
        }
        const legacyStoreNames = ['lastfm', 'config'];
        for (const legacyStoreName of legacyStoreNames) {
            const migratedSession = this.readLegacySession(legacyStoreName);
            if (!migratedSession?.key) {
                continue;
            }
            this.store.set(this.SESSION_STORE_KEY, migratedSession);
            this.logger.info(`Migrated Last.fm session from legacy store "${legacyStoreName}.json"`);
            break;
        }
        this.store.set(this.SESSION_MIGRATED_KEY, true);
    }
    readLegacySession(legacyStoreName) {
        try {
            const envPaths = env_paths_1.default || env_paths_1;
            const legacyConfigPath = envPaths('electron-store', { suffix: 'nodejs' }).config;
            const legacyStorePath = (0, node_path_1.join)(legacyConfigPath, `${legacyStoreName}.json`);
            if (!(0, node_fs_1.existsSync)(legacyStorePath) || legacyStorePath === this.store.path) {
                return undefined;
            }
            const legacyStore = new electron_store_1.default({
                cwd: legacyConfigPath,
                name: legacyStoreName,
                encryptionKey: 'lastfm-session-key',
            });
            return legacyStore.get(this.SESSION_STORE_KEY);
        } catch (error) {
            this.logger.debug(`Failed to read legacy Last.fm store "${legacyStoreName}.json"`, error);
            return undefined;
        }
    }
    isEnabled() {
        let isLastFmEnabled = store_js_1.getModSettings()?.scrobblers?.lastfm?.enable;
        return this.isLoggedIn() && isLastFmEnabled;
    }
    isLoggedIn() {
        const session = this.store.get(this.SESSION_STORE_KEY);
        return !!session && !!session.key;
    }
    getUserInfo() {
        const session = this.store.get(this.SESSION_STORE_KEY);
        return session?.key ? { user: { name: session.name || 'Last.fm' }, likeAccess: this.likeAccess } : undefined;
    }
    setLikeAccess(status) {
        if (this.likeAccess === status) return;
        this.likeAccess = status;
        events_js_1.sendLastFmUserInfoUpdated(undefined, this.getUserInfo());
    }
    async login() {
        await this.api.configureSystemProxy();

        const token = await this.api.getToken();

        return await new Promise((resolve, reject) => {
            const childWindow = new electron_1.BrowserWindow({
                resizable: false,
                maximizable: false,
                minimizable: false,
                width: 400,
                height: 400,
                titleBarStyle: 'hidden',
                ...(process.platform !== 'darwin'
                    ? {
                          titleBarOverlay: {
                              color: '#000',
                              symbolColor: '#fff',
                              height: 48,
                          },
                      }
                    : {}),
                contextIsolation: true,
                nodeIntegration: false,
                webPreferences: {
                    preload: node_path_1.join(__dirname, 'preload.js'),
                    devTools: true,
                },
            });

            let finished = false;
            childWindow.once('closed', async () => {
                if (finished) return;
                finished = true;
                try {
                    await this.fetchAndStoreSession(token);
                    events_js_1.sendLastFmUserInfoUpdated(undefined, this.getUserInfo());
                    resolve(undefined);
                } catch (error) {
                    reject(error);
                }
            });
            childWindow.loadURL(`https://www.last.fm/api/auth/?api_key=${this.API_KEY}&token=${token}`).catch((error) => {
                if (finished) return;
                finished = true;
                if (!childWindow.isDestroyed()) childWindow.close();
                reject(error);
            });
        });
    }
    async logout() {
        this.store.set(this.SESSION_MIGRATED_KEY, true);
        this.store.delete(this.SESSION_STORE_KEY);
        this.likeAccess = 'unknown';
        this.resetTrackState();
        const session = electron_1.session;
        await session.defaultSession.clearStorageData({ origin: 'https://www.last.fm' });

        const cookies = await session.defaultSession.cookies.get({});
        await Promise.all(
            cookies
                .filter((c) => (c.domain || '').includes('last.fm'))
                .map((c) => session.defaultSession.cookies.remove(`https://${c.domain.replace(/^\./, '')}`, c.name)),
        );

        this.logger.info('Logged out');
        events_js_1.sendLastFmUserInfoUpdated(undefined, undefined);
    }
    handleAutoLikeChange(enabled) {
        this.likeLookupInFlight = null;
        if (this.likeSyncInFlight) this.likeSyncInFlight.obsolete = true;
        this.nowPlayingLastFmTrack = null;
        this.nextLikeLookupAt = 0;
        if (!enabled) return;
        this.setLikeAccess('unknown');
        this.maybeLookupLikeState();
    }
    handleEvent(playingState, replay = false) {
        if (!this.isEnabled() || !playingState?.track) return;
        this.currentPlayingState = playingState;
        if (replay || this.isTrackChanged(playingState.track)) {
            this.handleTrackChange(playingState);
        } else if (this.isPlaybackStateChanged(playingState)) {
            this.handlePlaybackStateChange(playingState);
        }
        if (playingState.isPlaying && !this.nowPlayingRequested) {
            this.requestNowPlaying(playingState.track);
        }
        this.maybeLookupLikeState();
        this.handleLikeState();
    }
    resetTrackState() {
        ++this.trackRevision;
        this.currentTrack = null;
        this.currentTrackStartTime = null;
        this.currentTrackPlayedTime = 0;
        this.currentPlayingState = null;
        this.nowPlayingLastFmTrack = null;
        this.nowPlayingRequested = false;
        this.nowPlayingCompleted = false;
        this.likeLookupInFlight = null;
        this.nextLikeLookupAt = 0;
        this.likeSyncInFlight = null;
    }
    isTrackChanged(newTrack) {
        return this.currentTrack?.id !== newTrack.id;
    }
    handleTrackChange(playingState) {
        this.maybeScrobbleCurrentTrack();
        this.currentTrack = playingState.track;
        this.currentTrackStartTime = null;
        this.currentTrackPlayedTime = 0;
        ++this.trackRevision;
        this.nowPlayingLastFmTrack = null;
        this.nowPlayingRequested = false;
        this.nowPlayingCompleted = false;
        this.likeLookupInFlight = null;
        this.nextLikeLookupAt = 0;
        if (playingState.isPlaying) this.startTrackPlayback();
    }
    requestNowPlaying(track) {
        const revision = this.trackRevision;
        this.nowPlayingRequested = true;
        void this.updateNowPlaying(track).then((success) => {
            if (revision !== this.trackRevision || !this.isLoggedIn()) return;
            if (!success) {
                this.nowPlayingRequested = false;
                return;
            }
            this.nowPlayingCompleted = true;
            this.maybeLookupLikeState();
        });
    }
    maybeLookupLikeState() {
        if (!this.nowPlayingCompleted || !this.currentPlayingState?.isPlaying || !this.isEnabled() || !store_js_1.getModSettings()?.scrobblers?.lastfm?.autoLike) return;
        if (this.likeAccess === 'restricted' || this.nowPlayingLastFmTrack || this.likeLookupInFlight || this.likeSyncInFlight?.obsolete || Date.now() < this.nextLikeLookupAt) return;
        const revision = this.trackRevision;
        const track = this.currentTrack;
        const request = {};
        this.likeLookupInFlight = request;
        void (async () => {
            try {
                const remote = await this.api.getCurrentPlayingTrack();
                if (revision !== this.trackRevision || this.likeLookupInFlight !== request || !this.isLoggedIn()) return;
                if (!remote || !this.checkIfTrackStatesSynced(track, remote)) {
                    // The service may still be updating its recent-track view.
                    this.nextLikeLookupAt = Date.now() + 5000;
                    return;
                }
                this.nowPlayingLastFmTrack = remote;
                this.setLikeAccess('available');
                this.handleLikeState();
            } catch (error) {
                if (revision !== this.trackRevision || this.likeLookupInFlight !== request || !this.isLoggedIn()) return;
                if (isRestrictedOptionalMethod(error)) {
                    this.setLikeAccess('restricted');
                    this.logger.info('Optional Last.fm like access is restricted; normal scrobbling remains available.');
                } else {
                    this.nextLikeLookupAt = Date.now() + 5000;
                    this.logger.warn('Failed to check optional Last.fm like state', error);
                }
            } finally {
                if (this.likeLookupInFlight === request) this.likeLookupInFlight = null;
            }
        })();
    }
    handleLikeState() {
        if (!this.isEnabled() || !store_js_1.getModSettings()?.scrobblers?.lastfm?.autoLike || this.likeAccess === 'restricted' || this.likeSyncInFlight) return;
        const remote = this.nowPlayingLastFmTrack;
        const playingState = this.currentPlayingState;
        const isLiked = playingState?.actionsStore?.isLiked;
        if (!remote || typeof isLiked !== 'boolean' || !this.checkIfTrackStatesSynced(playingState.track, remote)) return;

        const loved = remote.loved;
        const remoteLiked = loved === true || loved === 1 || loved === '1' ? true : loved === false || loved === 0 || loved === '0' ? false : undefined;
        if (remoteLiked === undefined || remoteLiked === isLiked) return;
        void this.syncLikeState(isLiked, remote);
    }

    checkIfTrackStatesSynced(track, remoteTrack) {
        try {
            const info = (0, trackInfo_1.getTrackInfo)(track);
            return info.track === remoteTrack?.name && info.artist === remoteTrack?.artist?.name;
        } catch {
            return false;
        }
    }

    async syncLikeState(isLiked, remote) {
        // Keep writes serialized. The completion belongs to this track, not whichever track is playing later.
        const request = {};
        this.likeSyncInFlight = request;
        let succeeded = false;
        try {
            const action = isLiked ? this.api.like : this.api.unlike;
            await action.call(this.api, remote.name, remote.artist.name);
            if (this.likeSyncInFlight !== request || request.obsolete) return;
            const current = this.nowPlayingLastFmTrack;
            if (current?.name === remote.name && current?.artist?.name === remote.artist.name) {
                current.loved = isLiked ? '1' : '0';
            }
            this.logger.debug(isLiked ? 'Track liked on Last.fm' : 'Track unliked on Last.fm');
            succeeded = true;
        } catch (error) {
            if (request.obsolete) return;
            if (this.likeSyncInFlight === request && isRestrictedOptionalMethod(error)) {
                this.setLikeAccess('restricted');
                this.logger.info('Optional Last.fm love/unlove access is restricted; normal scrobbling remains available.');
            } else {
                this.logger.warn('Failed to sync Last.fm like state', error);
            }
        } finally {
            if (this.likeSyncInFlight === request) {
                this.likeSyncInFlight = null;
                if (request.obsolete) this.maybeLookupLikeState();
                // A failed write is retried by a subsequent state event, not in a tight loop.
                if (succeeded) this.handleLikeState();
            }
        }
    }
    isPlaybackStateChanged(playingState) {
        return this.currentTrack?.id === playingState.track?.id && (playingState.isPlaying ? this.currentTrackStartTime === null : this.currentTrackStartTime !== null);
    }
    handlePlaybackStateChange(playingState) {
        if (playingState.isPlaying) {
            this.startTrackPlayback();
        } else {
            this.pauseTrackPlayback();

            const isScrobbled = this.maybeScrobbleCurrentTrack();
            if (isScrobbled) {
                this.currentTrackPlayedTime = 0;
            }
        }
    }
    startTrackPlayback() {
        if (!this.currentTrack) return;
        this.currentTrackStartTime = Date.now();
    }
    pauseTrackPlayback() {
        if (!this.currentTrack || !this.currentTrackStartTime) return;
        this.currentTrackPlayedTime += Date.now() - this.currentTrackStartTime;
        this.currentTrackStartTime = null;
    }
    maybeScrobbleCurrentTrack() {
        if (!this.currentTrack) return false;
        const totalPlayedTime = this.calculateTotalPlayedTime();
        if (!this.isTrackEligibleForScrobble(this.currentTrack, totalPlayedTime)) return false;

        void this.sendScrobble(this.currentTrack);
        return true;
    }
    calculateTotalPlayedTime() {
        let totalTime = this.currentTrackPlayedTime;
        if (this.currentTrackStartTime) {
            totalTime += Date.now() - this.currentTrackStartTime;
        }
        return totalTime;
    }
    /**
     * Checks if a track is eligible for scrobbling
     *
     * @see https://www.last.fm/api/scrobbling#when-is-a-scrobble-a-scrobble
     *
     * @param track The track to check
     * @param {number} playedTimeMs The total played time of the track
     * @returns {boolean} result of the eligibility check
     */
    isTrackEligibleForScrobble(track, playedTimeMs) {
        if (track.durationMs < LastFmScrobbler.MIN_TRACK_DURATION_MS) {
            this.logger.info('Track is too short to scrobble');
            return false;
        }
        const minPlayTimeMs = Math.min(track.durationMs / 2, LastFmScrobbler.MAX_SCROBBLE_TIME_MS);
        if (playedTimeMs < minPlayTimeMs) {
            this.logger.info('Track is not played long enough to scrobble');
            return false;
        }
        return true;
    }
    async updateNowPlaying(track) {
        this.logger.info('Updating now playing: ', track.title);
        try {
            await this.api.updateNowPlaying((0, trackInfo_1.getTrackInfo)(track));
            return true;
        } catch (error) {
            this.logger.error(`Failed to update now playing for track: "${track.title}":`, error);
            return false;
        }
    }
    async sendScrobble(track) {
        this.logger.info('Scrobbling track:', track.title);
        try {
            await this.api.scrobble((0, trackInfo_1.getTrackInfo)(track));
        } catch (error) {
            this.logger.error(`Failed to send scrobble for track: "${track.title}":`, error);
        }
    }
    async fetchAndStoreSession(token) {
        const session = await this.api.getSession(token);
        if (typeof session?.key !== 'string' || !session.key || typeof session.name !== 'string' || !session.name) {
            throw new Error('Invalid Last.fm session');
        }
        this.store.set(this.SESSION_MIGRATED_KEY, true);
        this.store.set(this.SESSION_STORE_KEY, session);
        this.likeAccess = 'unknown';
        this.resetTrackState();
        this.logger.info('Session fetched and stored');
    }
    getStoredSession() {
        const session = this.store.get(this.SESSION_STORE_KEY);
        if (!session) throw new Error('No session found');
        return session;
    }
}
exports.LastFmScrobbler = LastFmScrobbler;
LastFmScrobbler.MIN_TRACK_DURATION_MS = 30000; // 30 seconds
LastFmScrobbler.MAX_SCROBBLE_TIME_MS = 420000; // 7 minutes
