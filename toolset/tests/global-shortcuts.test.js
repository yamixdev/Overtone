const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createShortcutRegistry } = require('../../src/main/lib/globalShortcuts/registration.js');

function fixture() {
    const registered = new Map(), blocked = new Set(), calls = [], actions = [], logs = [];
    const acceleratorApi = {
        register(key, callback) {
            calls.push(['register', key]);
            if (blocked.has(key)) return false;
            if (key === 'Ctrl+Throw') throw Error('OS rejected request');
            registered.set(key, callback);
            return true;
        },
        unregister(key) {
            calls.push(['unregister', key]);
            registered.delete(key);
        },
    };
    const registry = createShortcutRegistry({
        globalShortcut: acceleratorApi,
        isAccelerator: key => typeof key === 'string' && key.includes('+'),
        platform: 'win32',
        sendAction: (action, value) => actions.push([action, value]),
        logger: { warn: (...args) => logs.push(args) },
    });
    return { registry, registered, blocked, calls, actions, logs };
}
test('updating one action does not release unaffected registered hotkeys', () => {
    const { registry, registered, calls, actions } = fixture();
    assert.equal(registry.apply({ enable: true, PLAY: 'Ctrl+A', PAUSE: 'Ctrl+B' }).error, undefined);
    calls.length = 0;
    assert.equal(registry.apply({ enable: true, TOGGLE_PLAY: 'Control+A', PAUSE: 'Ctrl+B' }, { strict: true }).error, undefined);
    assert.deepEqual(calls, []);
    registered.get('Ctrl+A')();
    assert.deepEqual(actions, [['TOGGLE_PLAY', undefined]]);
});
test('a system conflict rolls back new bindings without losing the previous working shortcuts', () => {
    const { registry, registered, blocked } = fixture();
    registry.apply({ enable: true, PLAY: 'Ctrl+A' });
    blocked.add('Ctrl+C');
    const result = registry.apply({ enable: true, PAUSE: 'Ctrl+B', TOGGLE_PLAY: 'Ctrl+C' }, { strict: true });
    assert.match(result.error, /Ctrl\+C/);
    assert.deepEqual([...registered.keys()], ['Ctrl+A']);
});
test('duplicate accelerator aliases are rejected before making any system calls', () => {
    const { registry, calls } = fixture();
    const result = registry.apply({ enable: true, PLAY: 'Ctrl+Shift+A', PAUSE: 'Shift+Control+A' }, { strict: true });
    assert.match(result.error, /нескольким/);
    assert.equal(calls.length, 0);
});
test('invalid actions and invalid volume/seek parameters are not registered', () => {
    const { registry, registered, logs } = fixture();
    const result = registry.apply({ enable: true, INVALID: 'Ctrl+A', 'SET_VOLUME|oops': 'Ctrl+B', 'SET_PROGRESS|-1': 'Ctrl+C', PLAY: 'Ctrl+D' });
    assert(result.error);
    assert.deepEqual([...registered.keys()], ['Ctrl+D']);
    assert.equal(logs.length, 3);
});
test('combined hotkey commands preserve percent conversion and finite seek seconds', () => {
    const { registry, registered, actions } = fixture();
    registry.apply({ enable: true, 'PLAY SET_VOLUME|42 SET_PROGRESS|2.5': 'Ctrl+K' });
    registered.get('Ctrl+K')();
    assert.deepEqual(actions, [['PLAY', undefined], ['SET_VOLUME', 0.42], ['SET_PROGRESS', 2.5]]);
});
test('recording pauses owned shortcuts and resuming restores them; error handling does not crash', () => {
    const { registry, registered } = fixture();
    registry.apply({ enable: true, PLAY: 'Ctrl+A' });
    registry.apply({ enable: true, PLAY: 'Ctrl+A' }, { recording: true });
    assert.equal(registered.size, 0);
    assert(registry.apply({ enable: true, PLAY: 'Ctrl+A' }, { recording: true, strict: true }).error);
    const result = registry.apply({ enable: true, PLAY: 'Ctrl+A', PAUSE: 'Ctrl+Throw' });
    assert.match(result.error, /Ctrl\+Throw/);
    assert.deepEqual([...registered.keys()], ['Ctrl+A']);
});

test('strict malformed configuration cannot clear active shortcuts', () => {
    const { registry, registered } = fixture();
    registry.apply({ enable: true, PLAY: 'Ctrl+A' });
    assert(registry.apply({ PLAY: 'Ctrl+B' }, { strict: true }).error);
    assert.deepEqual([...registered.keys()], ['Ctrl+A']);
});
