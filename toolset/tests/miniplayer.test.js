const assert = require('node:assert/strict');
const { test } = require('node:test');
const path = require('node:path');
const { EventEmitter } = require('node:events');
const { loadMainModule } = require('./main-module-fixture.js');

function fixture(scaleFactor, windowSettings, { savePosition = true, saveDimensions = true, primaryArea = { x: 0, y: 0, width: 1920, height: 1080 }, secondaryArea = { x: 1920, y: 0, width: 1920, height: 1080 } } = {}) {
    const saved = new Map();
    const settings = { miniplayer: { savePosition, saveDimensions, window: windowSettings } };
    let secondary = secondaryArea;
    const screen = Object.assign(new EventEmitter(), {
        getPrimaryDisplay: () => ({ scaleFactor: 1, workArea: primaryArea }),
        getDisplayNearestPoint: () => ({ scaleFactor, workArea: secondary ?? primaryArea }),
    });
    class BrowserWindow extends EventEmitter {
        constructor(options) {
            super();
            this.options = options;
        }
        getSize() {
            return [this.options.width, this.options.height];
        }
        getPosition() {
            return [this.options.x, this.options.y];
        }
        getBounds() { return { x: this.options.x ?? 0, y: this.options.y ?? 0, width: this.options.width, height: this.options.height }; }
        setBounds(bounds) { Object.assign(this.options, bounds); }
        isDestroyed() {
            return false;
        }
    }
    const { MiniPlayer } = loadMainModule('src/main/lib/miniplayer/miniplayer.js', {
        electron: { screen, BrowserWindow, ipcMain: new EventEmitter() },
        path,
        fs: { existsSync: () => false },
        '../store.js': { set: (key, value) => saved.set(key, value) },
        '../pulsesyncDevConfig.js': { pulseSyncDevConfig: {} },
        './hex2hsl.js': () => ({ css: '#141414' }),
    });
    const mini = new MiniPlayer();
    mini.updateSettingsState(settings);
    return { mini, saved, screen, unplug() { secondary = null; screen.emit('display-removed', {}, {}); } };
}

for (const factor of [1, 1.25, 1.5, 2]) {
    test('restoring saved DIP geometry on a ' + factor * 100 + '% display preserves dimensions', { skip: process.platform === 'darwin' }, () => {
        const { mini, saved } = fixture(factor, { x: 2030, y: 80, width: 600, height: 450 });
        const window = mini.createMiniPlayer();
        assert.deepEqual(window.getSize(), [600, 450]);
        assert.deepEqual(window.getPosition(), [2030, 80]);
        window.emit('resized');
        window.emit('moved');
        assert.equal(saved.get('modSettings.miniplayer.window.width'), 600);
        assert.equal(saved.get('modSettings.miniplayer.window.height'), 450);
    });
}

test('disabling saved dimensions keeps the defaults in DIP on a scaled display', () => {
    const { mini } = fixture(2, { x: 2030, y: 80, width: 600, height: 450 }, { saveDimensions: false });
    assert.deepEqual(mini.createMiniPlayer().getSize(), [380, 590]);
});

test('an unplugged display resets the position without changing the saved size', () => {
    const { mini } = fixture(1.5, { x: -2200, y: 40, width: 600, height: 450 });
    const window = mini.createMiniPlayer();
    assert.equal(window.options.center, true);
    assert.deepEqual(window.getSize(), [600, 450]);
});

test('disabling saved position still restores the size without applying display scaling', () => {
    const { mini } = fixture(1.5, { x: 2030, y: 80, width: 600, height: 450 }, { savePosition: false });
    const window = mini.createMiniPlayer();
    assert.equal(window.options.center, true);
    assert.deepEqual(window.getSize(), [600, 450]);
});

test('restoring a mini-player near the bottom right keeps its entire window on the saved display', () => {
    const { mini } = fixture(1.5, { x: 3800, y: 1040, width: 600, height: 450 });
    const window = mini.createMiniPlayer();
    assert.deepEqual(window.getBounds(), { x: 3240, y: 630, width: 600, height: 450 });
});

test('a saved large window is constrained to the remaining monitor after unplug', () => {
    const { mini } = fixture(1, { x: 2500, y: 0, width: 1600, height: 1000 }, {
        primaryArea: { x: 0, y: 0, width: 800, height: 600 }, secondaryArea: null,
    });
    const window = mini.createMiniPlayer();
    assert.deepEqual(window.getSize(), [800, 600]);
    assert.equal(window.options.center, true);
});

test('invalid saved dimensions are replaced with defaults rather than passed to Electron', () => {
    const { mini } = fixture(1, { x: 2030, y: 80, width: -1, height: Number.NaN });
    assert.deepEqual(mini.createMiniPlayer().getSize(), [380, 590]);
});

test('an open mini-player moves onto the remaining screen and unregisters display listeners on close', () => {
    const { mini, screen, unplug } = fixture(1.5, { x: 2030, y: 80, width: 600, height: 450 });
    const window = mini.createMiniPlayer();
    assert.equal(screen.listenerCount('display-removed'), 1);
    unplug();
    assert.deepEqual(window.getBounds(), { x: 660, y: 315, width: 600, height: 450 });
    window.emit('closed');
    assert.equal(screen.listenerCount('display-removed'), 0);
    assert.equal(screen.listenerCount('display-metrics-changed'), 0);
});
