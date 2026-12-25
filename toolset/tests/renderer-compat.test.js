const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const chunks = path.resolve(__dirname, '../../src/app/_next/static/chunks');
function findChunk(needle) {
    for (const entry of fs.readdirSync(chunks, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith('.js')) continue;
        const source = fs.readFileSync(path.join(entry.parentPath, entry.name), 'utf8');
        if (source.includes(needle)) return source;
    }
    throw Error('Missing renderer hook: ' + needle);
}
function marker(source, name) {
    const begin = '// for PulseSync: BEGIN ' + name;
    const end = '// for PulseSync: END ' + name;
    const start = source.indexOf(begin);
    const stop = source.indexOf(end, start);
    assert(start >= 0 && stop > start, name);
    return source.slice(start + begin.length, stop);
}
test('Ynison V2 experiment cannot bypass the V1 local-state compatibility gate', () => {
    const source = findChunk('pulseSyncYnisonV2LocalRestoreSupported');
    const code = marker(source, 'retain the native Ynison V1 contract until local restore supports V2');
    const gate = vm.runInNewContext(code + '\npulseSyncUseYnisonV2', {});
    for (const experimental of [true, false]) assert.equal(gate({ checkExperiment: () => experimental }), false);
    assert(source.includes('pulseSyncUseYnisonV2(a) ? (0, k.jsx)(sj'));
    assert(source.includes('pulseSyncYnisonPlugins = [a, pulseSyncUseYnisonV2(d) ? t : e]'));
    assert(source.includes('sonata: ec, isYnisonDisabled: B'));
});
function localRestoreFixture({ valid = true, otherAccount = false, remote = false } = {}) {
    const source = findChunk('function createLocalYnisonState(client, initialUserId)');
    const begin = source.indexOf('function createLocalYnisonState(client, initialUserId)');
    const end = source.indexOf('\n            class O {', begin);
    assert(end > begin);
    const cached = {
        player_queue: {
            playable_list: [{ playable_id: 'synthetic-track' }],
            current_playable_index: valid ? 0 : 7,
            entity_id: 'synthetic-playlist',
            entity_type: 'PLAYLIST',
            options: { repeat_mode: 'NONE' },
        },
        status: { paused: false, progress_ms: 7500, duration_ms: 10000, playback_speed: 1 },
    };
    const empty = { player_queue: { playable_list: [] } };
    const store = new Map([['pulsesync.ynison-state.v1:fixture-a', JSON.stringify({ playerState: cached, volume: 0.4 })]]);
    const changes = [], errors = [];
    let timerId = 0;
    const client = {
        variables: { puid: 'fixture-a' },
        connector: { connectorConfig: {}, on() {}, state: { connectionState: { onChange() {} } } },
        stateController: {
            currentState: { player_state: empty, devices: [] },
            getLocalPlaybackSnapshot: () => ({ playerState: empty, canRestore: true }),
            on() {},
            updateState(x) { changes.push(x); },
        },
        deviceConfig: { info: { device_id: 'fixture-device' }, defaultVolume: 1 },
        createOutgoingDeviceData: () => ({ info: { device_id: 'fixture-device' }, volume_info: { volume: 1 } }),
        logger: { error(...args) { errors.push(args); } },
    };
    const window = {
        localStorage: { getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key) },
        addEventListener() {},
    };
    const factory = vm.runInNewContext('(' + source.slice(begin, end) + ')', {
        window, setTimeout: () => ++timerId, clearTimeout() {},
        o: { UPDATED: 'updated', PARSING_ERROR: 'parsing' },
        _: { HB: { CONNECTION_ERROR: 'connection', HUB_ERROR: 'hub', HUB_MESSAGE_PARSING_ERROR: 'message' }, iv: { DISCONNECTED: 'disconnected' } },
        h: () => ({ player_state: empty, devices: [] }), d: { fD: device => ({ device, revision: 0 }) },
    });
    const restore = factory(client, 'fixture-a');
    if (otherAccount) client.variables.puid = 'fixture-b';
    if (remote) restore.onServerState({ player_state: cached, devices: [] });
    return { changes, errors, restore };
}
test('V1 local restore keeps playback paused, position and volume, once', () => {
    const { changes, errors, restore } = localRestoreFixture();
    restore.onConnectionDisabled();
    restore.onConnectionDisabled();
    assert.equal(errors.length, 0);
    assert.equal(changes.length, 1);
    const change = changes[0];
    assert.equal(change.trigger, 'PulseSyncLocalRestore');
    assert.equal(change.newState.player_state.status.paused, true);
    assert.equal(change.newState.player_state.status.progress_ms, 7500);
    assert.equal(change.newState.devices[0].volume_info.volume, 0.4);
    assert.equal(change.newState.active_device_id_optional, 'fixture-device');
    assert.equal(restore.awaitingServerState, true);
});
for (const options of [{ valid: false }, { otherAccount: true }, { remote: true }]) {
    test('V1 local restore rejects invalid, foreign or already superseded state: ' + JSON.stringify(options), () => {
        const { changes, restore } = localRestoreFixture(options);
        restore.onConnectionDisabled();
        assert.equal(changes.length, 0);
    });
}
test('legacy Wave setting coexists with the new native wheel parser', () => {
    const source = findChunk('const pulseSyncPrepareWheelItems');
    const code = marker(source, 'insert the legacy wave-settings wheel item when requested');
    let enabled = false;
    const prepare = vm.runInNewContext(code + '\npulseSyncPrepareWheelItems', {
        window: { nativeSettings: { get: () => enabled } }, oV: { D: { SETTING: 'setting' } }, oB: { y: { CONTROL: 'control' } },
    });
    const items = [{ id: 'wave', type: 'wave' }, { id: 'previous-setting', type: 'setting' }, { id: 'album', type: 'album' }];
    assert.equal(prepare(items), items);
    enabled = true;
    const result = prepare(items);
    assert.deepEqual(Array.from(result, x => x.id), ['wave', 'setting', 'album']);
    assert.equal(items.length, 3);
});
function playerFixture() {
    const source = findChunk('invalidate stale play, pause and reload requests across async hooks');
    const code = marker(source, 'invalidate stale play, pause and reload requests across async hooks');
    const pending = new Map(), started = [];
    class Base {
        getMediaSource({ entity }) { return new Promise(resolve => pending.set(entity.playId, resolve)); }
    }
    const Player = vm.runInNewContext('(class H extends Y {' + code + '})', {
        Y: Base, performance: { now: () => 0 },
        o: { PAUSED: 'paused', PLAYING: 'playing', MEDIA_ELEMENT_ERROR: 'error', BUFFERING: 'buffering', LOADING_MEDIA_SOURCE: 'loading' },
    });
    const p = new Player();
    const hook = { promise: async () => {} };
    p.hooks = { beforeMediaStartPlaying: hook, afterMediaStartPlaying: hook, afterError: hook, beforeMediaPause: hook, afterMediaPause: hook };
    p.core = { abortPendingStartup() {}, source: { paused: true }, pause: async () => {} };
    p.state = { status: { value: 'paused' } };
    p.handlers = { paused() {} };
    p.corePlay = async (_options, entity) => { started.push(entity.playId); };
    return { p, pending, started };
}
test('5.133.2 playback hooks ignore a stale track request and preserve activePlayId', async () => {
    const { p, pending, started } = playerFixture();
    const first = p.play({ entity: { playId: 'old' }, positionSec: 0 });
    const second = p.play({ entity: { playId: 'new' }, positionSec: 0 });
    pending.get('new')('mock-source');
    await second;
    pending.get('old')('mock-source');
    await first;
    assert.deepEqual(started, ['new']);
    assert.equal(p.activePlayId, 'new');
});
test('5.133.2 playback pause cancels a source request before any local playback', async () => {
    const { p, pending, started } = playerFixture();
    const pendingPlay = p.play({ entity: { playId: 'old' }, positionSec: 0 });
    await p.pause();
    pending.get('old')('mock-source');
    await pendingPlay;
    assert.deepEqual(started, []);
});

test('V1 device diff publishes a disappeared device without unrelated state changes', () => {
    const source = findChunk('function createLocalYnisonState(client, initialUserId)');
    const begin = source.indexOf('calculateDevicesDiff(e) {');
    const end = source.indexOf('calculateEntityIdDiff(e) {', begin);
    assert(begin >= 0 && end > begin);
    const method = vm.runInNewContext('({' + source.slice(begin, end).trim() + '})').calculateDevicesDiff;
    const browser = { info: { device_id: 'browser' }, is_offline: false };
    const phone = { info: { device_id: 'phone' }, is_offline: false };
    const state = { devices: [browser, phone] };
    const native = { state, options: { deviceConfig: { info: { device_id: 'local' } } }, diff: {} };
    method.call(native, { newState: { devices: [browser, phone] } });
    assert.equal(native.diff.devices, undefined);
    method.call(native, { newState: { devices: [browser] } });
    assert.equal(native.diff.devices.length, 1);
    assert.equal(native.diff.changedConnectionStatusDevice.info.device_id, 'phone');
    assert.equal(native.diff.changedConnectionStatusDevice.is_offline, true);
    assert.equal(phone.is_offline, false);
});
test('V1 connector ignores late events from a replaced socket and accepts current events', () => {
    const source = findChunk('function createLocalYnisonState(client, initialUserId)');
    const begin = source.indexOf('connectToHub() {');
    const end = source.indexOf('reconnect() {', begin);
    assert(begin >= 0 && end > begin);
    class FakeSocket extends EventTarget {}
    const method = vm.runInNewContext('({' + source.slice(begin, end).trim() + '})', {
        WebSocket: FakeSocket,
        p: { m: () => ({}) }, n: { i: { CONNECTED: 'connected', DISCONNECTED: 'disconnected' } },
        r: { H: { CONNECTED: 'connected', DISCONNECTED: 'disconnected', CONNECTION_ERROR: 'error' } },
        C: { Z: Error }, a: { t: { HUB: 'hub' } },
        s: { d: { CLIENT: 'client', SERVER: 'server' } }, S: '[CLIENT-REASON]',
    }).connectToHub;
    const events = [], messages = [];
    let clears = 0, reconnects = 0;
    const client = {
        connectorConfig: { device: {}, hubConnectionConfig: { protocol: 'wss://', path: '/test' }, reconnectAttemptsLimit: 2 },
        state: { redirectorResponse: { value: { host: 'synthetic.invalid' } }, connectionState: { value: 'connecting' } },
        reconnectAttempts: 0,
        emitter: { emit: (name) => events.push(name) },
        onReceiveMessage: () => messages.push('received'),
        clearConnection() { clears++; this.socket = null; },
        reconnect() { reconnects++; },
    };
    method.call(client);
    const old = client.socket;
    method.call(client);
    const current = client.socket;
    for (const name of ['open', 'message', 'error', 'close']) {
        const event = new Event(name);
        if (name === 'close') Object.defineProperty(event, 'reason', { value: '' });
        old.dispatchEvent(event);
    }
    assert.equal(client.socket, current);
    assert.equal(client.state.connectionState.value, 'connecting');
    assert.equal(clears, 0);
    assert.equal(reconnects, 0);
    assert.deepEqual(events, []);
    assert.deepEqual(messages, []);
    current.dispatchEvent(new Event('open'));
    current.dispatchEvent(new Event('message'));
    assert.equal(client.state.connectionState.value, 'connected');
    assert.deepEqual(events, ['connected']);
    assert.deepEqual(messages, ['received']);
    current.dispatchEvent(new Event('error'));
    assert.equal(reconnects, 1);
    const close = new Event('close');
    Object.defineProperty(close, 'reason', { value: '' });
    current.dispatchEvent(close);
    assert.equal(clears, 1);
    assert.equal(client.socket, null);
    assert.equal(client.state.connectionState.value, 'disconnected');
    assert.deepEqual(events, ['connected', 'error', 'disconnected']);
});
