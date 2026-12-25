const assert = require('node:assert/strict');
const { test } = require('node:test');
const { loadMainModule, Logger } = require('./main-module-fixture.js');

const state = (id, liked, isPlaying = true) => ({
    track: { id, title: 'Title ' + id, artists: [{ name: 'Artist' }], durationMs: 120000 },
    actionsStore: liked === undefined ? undefined : { isLiked: liked },
    isPlaying,
    status: isPlaying ? 'playing' : 'paused',
});
const remoteTrack = (id, loved = '0') => ({ name: 'Title ' + id, artist: { name: 'Artist' }, loved });
const flush = () => new Promise((resolve) => setImmediate(resolve));
function deferred() {
    let resolve, reject;
    const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject };
}

function fixture({ existingSession, legacySession } = {}) {
    const active = new Map(existingSession ? [['session', existingSession]] : []);
    const legacy = new Map(legacySession ? [['session', legacySession]] : []);
    class Store {
        constructor({ cwd }) {
            this.values = cwd ? legacy : active;
            this.path = cwd ? '/legacy/lastfm.json' : '/active/lastfm.json';
        }
        get(key) {
            return this.values.get(key);
        }
        set(key, value) {
            this.values.set(key, value);
        }
        delete(key) {
            this.values.delete(key);
        }
    }

    const calls = [];
    const lookups = [];
    const requests = [];
    const settings = { scrobblers: { lastfm: { enable: true, autoLike: true, separatorType: 1 } } };
    const getModSettings = () => settings;
    const { getTrackInfo } = loadMainModule('src/main/lib/scrobble/services/lastfm/utils/trackInfo.js', { '../../../../store.js': { getModSettings } });
    class Api {
        updateNowPlaying(info) {
            const next = deferred();
            lookups.push({ info, ...next });
            return next.promise;
        }
        like(track, artist) {
            return this.sync(true, track, artist);
        }
        unlike(track, artist) {
            return this.sync(false, track, artist);
        }
        sync(liked, track, artist) {
            const next = deferred();
            calls.push([liked, track, artist]);
            requests.push(next);
            return next.promise;
        }
        async getSession() {
            return { key: 'new-session', name: 'new-user' };
        }
    }
    const { LastFmScrobbler } = loadMainModule('src/main/lib/scrobble/services/lastfm/LastFmScrobbler.js', {
        electron: { session: { defaultSession: { clearStorageData: async () => {}, cookies: { get: async () => [] } } } },
        '../../../../packages/logger/Logger': { Logger },
        '../../../store': { getModSettings },
        '../../../../events': { sendLastFmUserInfoUpdated() {} },
        'electron-store': { default: Store },
        './utils/trackInfo': { getTrackInfo },
        './api/LastFmApi': { LastFmApi: Api },
        '../../constants/scrobblerTypeEnum': { ScrobblerTypeEnum: { LastFm: 1 } },
        'node:fs': { existsSync: () => true },
        'env-paths': { default: () => ({ config: '/legacy' }) },
    });
    const create = () => new LastFmScrobbler('test', 'test', 'https://example.invalid');
    return { create, calls, lookups, requests, settings, active, legacy };
}

function authenticated() {
    return fixture({ existingSession: { key: 'fake-session' } });
}

test('migrates a legacy Last.fm session once but never resurrects it after logout', async () => {
    const f = fixture({ legacySession: { key: 'legacy-session' } });
    const first = f.create();
    assert.equal(first.isLoggedIn(), true);
    await first.logout();
    const restarted = f.create();
    assert.equal(restarted.isLoggedIn(), false);
    await restarted.fetchAndStoreSession('test-token');
    assert.equal(f.create().getStoredSession().key, 'new-session');
});

test('logout prevents legacy fallback for a session created by earlier versions', async () => {
    const f = fixture({ existingSession: { key: 'active-session' }, legacySession: { key: 'stale-session' } });
    await f.create().logout();
    assert.equal(f.create().isLoggedIn(), false);
});

test('late lookup for an old track by the same artist cannot overwrite current like state', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    s.handleEvent(state('b', true));
    f.lookups[1].resolve(remoteTrack('b', '1'));
    await flush();
    f.lookups[0].resolve(remoteTrack('a'));
    await flush();
    assert.deepEqual(f.calls, []);
});

test('new track with an unlike action is synchronized once, not repeated by duplicate events', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', false));
    f.lookups[0].resolve(remoteTrack('a', '1'));
    await flush();
    assert.deepEqual(f.calls, [[false, 'Title a', 'Artist']]);
    s.handleEvent(state('a', false));
    assert.equal(f.calls.length, 1);
    f.requests[0].resolve();
    await flush();
    s.handleEvent(state('a', false));
    assert.equal(f.calls.length, 1);
});

test('syncs against the latest local state when lookup responds after a toggle', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    s.handleEvent(state('a', false));
    f.lookups[0].resolve(remoteTrack('a', '0'));
    await flush();
    assert.deepEqual(f.calls, []);
});

test('serializes toggles and coalesces duplicates while a like is in flight', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    f.lookups[0].resolve(remoteTrack('a'));
    await flush();
    s.handleEvent(state('a', true));
    s.handleEvent(state('a', false));
    assert.deepEqual(f.calls, [[true, 'Title a', 'Artist']]);
    f.requests[0].resolve();
    await flush();
    assert.deepEqual(f.calls, [
        [true, 'Title a', 'Artist'],
        [false, 'Title a', 'Artist'],
    ]);
    f.requests[1].resolve();
    await flush();
    assert.equal(f.calls.length, 2);
});

test('does not use a remote track when either title or artist differs, or the local like is unknown', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    f.lookups[0].resolve(remoteTrack('other'));
    await flush();
    s.handleEvent(state('b', undefined));
    f.lookups[1].resolve(remoteTrack('b', '1'));
    await flush();
    assert.deepEqual(f.calls, []);
});

test('an initially paused track is looked up when it starts playing', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true, false));
    assert.equal(f.lookups.length, 0);
    s.handleEvent(state('a', true));
    assert.equal(f.lookups.length, 1);
    f.lookups[0].resolve(remoteTrack('a', '0'));
    await flush();
    assert.deepEqual(f.calls, [[true, 'Title a', 'Artist']]);
    f.requests[0].resolve();
});

test('logout discards an outstanding lookup', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    await s.logout();
    f.lookups[0].resolve(remoteTrack('a'));
    await flush();
    assert.deepEqual(f.calls, []);
});

test('manager delivers a like-only state change despite playback debounce', (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { ScrobblerManager } = loadMainModule('src/main/lib/scrobble/ScrobblerManager.js', {
        '../../packages/logger/Logger': { Logger },
        '../store': {},
    });
    const manager = new ScrobblerManager();
    const received = [];
    manager.registerScrobbler({ isEnabled: () => true, handleEvent: (data) => received.push(data.actionsStore?.isLiked) });
    manager.processPlayingState(state('a', true));
    manager.handlePlayingState(state('a', false));
    t.mock.timers.tick(ScrobblerManager.DEBOUNCE_DELAY_MS);
    assert.deepEqual(received, [true, false]);
});
test('a completed old-track write does not mark the new track as loved', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    f.lookups[0].resolve(remoteTrack('a'));
    await flush();
    s.handleEvent(state('b', true));
    f.lookups[1].resolve(remoteTrack('b'));
    await flush();
    f.requests[0].resolve();
    await flush();
    assert.deepEqual(f.calls, [
        [true, 'Title a', 'Artist'],
        [true, 'Title b', 'Artist'],
    ]);
    f.requests[1].resolve();
});

test('failed like writes do not mark success, cause unhandled rejection, or create a tight retry loop', async () => {
    const f = authenticated();
    const s = f.create();
    s.handleEvent(state('a', true));
    f.lookups[0].resolve(remoteTrack('a'));
    await flush();
    f.requests[0].reject(new Error('offline'));
    await flush();
    assert.equal(f.calls.length, 1);
    s.handleEvent(state('a', true));
    assert.equal(f.calls.length, 2);
    f.requests[1].resolve();
});
