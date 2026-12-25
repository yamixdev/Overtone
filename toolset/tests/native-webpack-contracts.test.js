const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

const app = path.resolve(__dirname, '../../src/app');
const read = file => fs.readFileSync(path.join(app, file), 'utf8');

function nativeWebpack({ exposeDownload = false } = {}) {
    const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', {
        url: 'https://example.invalid/',
        runScripts: 'outside-only',
        pretendToBeVisual: true,
    });
    try {
        const window = dom.window;
        window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
        window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
        window.TextEncoder = TextEncoder;
        window.TextDecoder = TextDecoder;
        window.fetch = () => Promise.reject(new Error('Network disabled for contract tests'));

        // Use the real main-page webpack runtime and route script order, including repeated module IDs.
        // Register actual factories but skip only Next's startup callback: no account, network or Electron.
        const files = [...read('index.html').matchAll(/<script[^>]+src="([^"]+)"[^>]*>/g)]
            .map(match => match[1].slice(1))
            .filter(file => file.startsWith('_next/static/chunks/') && !/webpack-|polyfills-/.test(file));
        window.eval(read('_next/static/chunks/webpack-1e11d709bbd36e1c.js'));
        const registry = window.webpackChunk_N_E;
        let require;
        registry.push([[900000], {}, webpackRequire => { require = webpackRequire; }]);
        for (const file of files) {
            let code = read(file);
            if (exposeDownload && file.endsWith('/467-df561d50723f9569.js')) {
                // Add a test-only getter to the original private component; run its real MobX wrapper and React hooks.
                const marker = '// for PulseSync: END download-to-file action in the track context menu';
                assert.ok(code.includes(marker));
                code = code.replace(marker, 'i.d(t,{ __testDownloadItem:()=>downloadTrackToFile });');
            }
            window.webpackChunk_N_E = [];
            window.eval(code);
            for (const payload of window.webpackChunk_N_E) registry.push(payload.slice(0, 2));
            window.webpackChunk_N_E = registry;
        }
        return { require, window, close: () => dom.window.close() };
    } catch (error) {
        dom.window.close();
        throw error;
    }
}

test('the main route initializes the real layout, Track context menu and their consumers', () => {
    const fixture = nativeWebpack();
    try {
        const require = fixture.require;
        assert.equal(typeof require(88800).jsx, 'function');
        assert.equal(typeof require(84961).PA, 'function');
        assert.ok(require(11534)._, 'Track context menu factory must initialize');
        assert.ok(require(40186).DefaultLayout, 'layout must load the Track menu and Wave dependencies');
        for (const [moduleId, exportName] of [[73805, 'Q'], [10829, 'K'], [20451, 'D'], [14814, 'Z']]) {
            assert.ok(require(moduleId)[exportName], 'Route consumer ' + moduleId + ' must initialize');
        }
        const wave = require(913004);
        assert.equal(typeof require(98742).g8, 'function');
        assert.equal(typeof require(98742).lU, 'function');
        assert.ok(wave.waveCoverHsl('#ff0000'), 'Wave cover palette must use the current native helper module');
    } finally {
        fixture.close();
    }
});

test('the real download menu renders and forwards a synthetic track without a hook or export error', async () => {
    const fixture = nativeWebpack({ exposeDownload: true });
    const { require, window } = fixture;
    let root;
    const calls = [];
    const errors = [];
    try {
        window.musicDesktop = { pulsesync: { downloads: { track: (...args) => { calls.push(args); } } } };
        root = require(92755).createRoot(window.document.body.appendChild(window.document.createElement('main')), {
            onUncaughtError: error => errors.push(error),
        });
        root.render(require(88800).jsx(require(11534).__testDownloadItem, {
            track: { id: 'synthetic-track', title: 'Fixture', artists: [{ name: 'Synthetic' }] },
        }));

        let button;
        for (let attempt = 0; attempt < 100; attempt++) {
            button = window.document.querySelector('[data-test-id="CONTEXT_MENU_DOWNLOAD_BUTTON"]');
            if (button || errors.length) break;
            await new Promise(resolve => setTimeout(resolve, 20));
        }
        assert.equal(errors.length, 0, errors[0]?.stack);
        assert.ok(button, 'the native menu item must render');
        button.click();
        assert.deepEqual(calls, [['synthetic-track', 'Synthetic — Fixture']]);
    } finally {
        root?.unmount();
        fixture.close();
    }
});

test('Track and StoreProvider initialize; metadata registration uses the real MST provider', () => {
    const fixture = nativeWebpack();
    try {
        const require = fixture.require;
        assert.equal(typeof require(999994).metadataModelActions, 'function');
        assert.equal(typeof require(50931).StoreProvider, 'function');
        const Track = require(96826).v;
        assert.equal(typeof Track.create, 'function');
        const track = Track.create({
            id: 'synthetic-track',
            title: 'Fixture',
            isAvailable: true,
            isRemoved: false,
            artists: [],
            albums: [],
        }, {});
        assert.equal(track.title, 'Fixture');
        const pending = fixture.window.__pulseSyncPendingMetadataModels;
        assert.equal(pending.length, 1);
        assert.equal(pending[0].kind, 'track');
        assert.equal(pending[0].model, track);
        assert.equal(pending[0].adapter.getSnapshot(track).id, 'synthetic-track');
        require(40753).zr(track);
        assert.equal(pending.length, 0, 'metadata lifecycle cleans up the real model on destroy');
    } finally {
        fixture.close();
    }
});
