const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

const app = path.resolve(__dirname, '../../src/app');
const read = file => fs.readFileSync(path.join(app, file), 'utf8');

function nativeWebpack({ exposeDownload = false, exposeBehavior = false, route = "index.html", flightModule = null } = {}) {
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
        let files = [...read(route).matchAll(/<script[^>]+src="([^"]+)"[^>]*>/g)]
            .map(match => match[1].slice(1))
            .filter(file => file.startsWith('_next/static/chunks/') && !/webpack-|polyfills-/.test(file));
        if (flightModule !== null) {
            // Next can resolve a child RSC module before the large parent layout script arrives.
            // Keep the webpack/React bootstrap and only this reference's real Flight dependency list.
            const refs = read(route.replace(/\.html$/, '.txt')).split('\n')
                .filter(line => /^[0-9a-f]+:I/.test(line))
                .map(line => JSON.parse(line.slice(line.indexOf(':I') + 2)));
            const ref = refs.find(entry => entry[0] === flightModule);
            assert.ok(ref, 'Missing RSC module reference ' + flightModule);
            files = [...new Set([
                ...files.filter(file => /(?:2670-|main-app-|e06a6886-)/.test(file)),
                ...ref[1].filter((_, index) => index % 2 === 1).map(url => '_next/' + url),
            ])];
        }
        window.eval(read('_next/static/chunks/webpack-1e11d709bbd36e1c.js'));
        const registry = window.webpackChunk_N_E;
        let require;
        registry.push([[900000], {}, webpackRequire => { require = webpackRequire; }]);
        for (const file of files) {
            let code = read(file).replace(/\r\n/g, '\n');
            if (exposeDownload && file.endsWith('/467-df561d50723f9569.js')) {
                // Add a test-only getter to the original private component; run its real MobX wrapper and React hooks.
                const marker = '// for PulseSync: END download-to-file action in the track context menu';
                assert.ok(code.includes(marker));
                code = code.replace(marker, 'i.d(t,{ __testDownloadItem:()=>downloadTrackToFile });');
            }
            if (exposeBehavior) {
                // Expose private native components/models with test-only getters; their bodies and real imported dependencies are unchanged.
                if (file.endsWith('/7161-d5a4fda3fe5c1acb.js')) {
                    const marker = '            var W = L(69704),';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, '            L.d(t, { __testReleaseNotes: () => K });\n' + marker);
                }
                if (file.endsWith('/540-db9e51e54024aad0.js')) {
                    const marker = 'a.d(t, { StoreProvider: () => uV });';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, 'a.d(t, { StoreProvider: () => uV, __testReleaseNotesModel: () => dn });');
                }
                if (file.endsWith('/79-5a8fa38f1eeed82b.js')) {
                    const marker = '// for PulseSync: END download-to-file action in the album context menu';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, 'i.d(t,{ __testDownloadAlbum:()=>pulseSyncDownloadAlbumToFile });');
                }
                if (file.endsWith('/page-831e78ff4bb53140.js')) {
                    const marker = 'r.d(t, { B: () => er });';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, 'r.d(t,{B:()=>er,__testCreatedPlaylistMenu:()=>Q});');
                }
                if (file.endsWith('/page-d6a824c05689f7c0.js')) {
                    const marker = 'a.d(t, { default: () => e6 })';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, 'a.d(t,{default:()=>e6,__testArtistHeaderItem:()=>pulseSyncRenderHeaderArtistItem})');
                }
                if (file.endsWith('/430-14f71b7548cd441b.js')) {
                    const marker = 'a.d(t, { DefaultLayout: () => rc });';
                    const body = 'rc = (0, h.PA)((e) => {';
                    assert.ok(code.includes(marker) && code.includes(body));
                    code = code.replace(marker, marker + ' let testLayoutBody; a.d(t,{__testLayoutBody:()=>testLayoutBody});');
                    code = code.replace(body, 'rc = (0, h.PA)(testLayoutBody = (e) => {');
                }
                if (file.endsWith('/4292-fc3cf8ef6fab98b6.js')) {
                    const marker = 'i.d(t, { MainPage: () => rB });';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, 'let testWaveBody,testMainBody; i.d(t,{MainPage:()=>rB,__testWaveControls:()=>ik,__testWaveBody:()=>testWaveBody,__testMainBody:()=>testMainBody,__testWasapiBadge:()=>PulseSyncWaveWasapiDeviceBadge,__testWaveSeedHandler:()=>createPulseSyncWaveSeedHandler});');
                    code = code.replace('rS = (0, p.PA)((e) => {','rS = (0, p.PA)(testWaveBody = (e) => {');
                    code = code.replace('rB = (0, p.PA)((e) => {','rB = (0, p.PA)(testMainBody = (e) => {');
                }
                if (file.endsWith('/3450-533fbc69a94cadc9.js')) {
                    const marker = 'waveCoverHsl: () => waveCoverHsl,';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, marker + ' __testSampleCover: () => sampleCover,');
                }
                if (file.endsWith('/page-d15ba15449cd4ca1.js')) {
                    const marker = 'r.d(t, { SettingsPage: () => eP });';
                    assert.ok(code.includes(marker));
                    code = code.replace(marker, marker + ' r.d(t,{__testSettingsButton:()=>ed,__testSettingsToggle:()=>ex});');
                }
                if (file.endsWith('/layout-96e01d0e5659cf99.js')) {
                    const fadeMarker = "99295: (e, t, a) => {\n            'use strict';";
                    assert.ok(code.includes(fadeMarker));
                    code = code.replace(fadeMarker, fadeMarker + ' a.d(t,{__testFadeEffect:()=>t_});');
                }
            }
            window.webpackChunk_N_E = [];
            window.eval(code);
            for (const payload of window.webpackChunk_N_E) registry.push(payload.slice(0, 2));
            window.webpackChunk_N_E = registry;
        }
        return { require, window, close: () => dom.window.close(),
            registerChunk(file) {
                window.webpackChunk_N_E = [];
                try {
                    window.eval(read(file));
                    for (const payload of window.webpackChunk_N_E) registry.push(payload.slice(0, 2));
                } finally {
                    window.webpackChunk_N_E = registry;
                }
            },
        };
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
        assert.equal(wave.waveCoverHsl(require(98742).g8('#ff0000')), 'hsl(0 100% 50%)');
    } finally {
        fixture.close();
    }
});

for (const [route, moduleId, exportName] of [
    ['index.html', 40186, 'DefaultLayout'],
    ['index.html', 99931, 'MainPage'],
    ['video.html', 40186, 'DefaultLayout'],
    ['video.html', 99931, 'MainPage'],
    ['album.html', 40186, 'DefaultLayout'],
    ['not-found.html', 40186, 'DefaultLayout'],
]) {
    test(route + ' Flight reference ' + exportName + ' initializes before the parent layout loads', () => {
        const fixture = nativeWebpack({ route, flightModule: moduleId });
        try {
            assert.equal(fixture.require.m[99295], undefined, 'parent SonataProvider factory must still be absent');
            assert.ok(fixture.require(moduleId)[exportName]);
            const wave = fixture.require(913004);
            assert.equal(typeof wave.useWaveCoverPalette, 'function');
            assert.equal(typeof fixture.require(98742).g8, 'function');
        } finally {
            fixture.close();
        }
    });
}

test('the lazy Wave shader reuses the palette after the remaining product scripts arrive', () => {
    const fixture = nativeWebpack({ flightModule: 99931 });
    try {
        fixture.require(99931);
        const wave = fixture.require(913004);
        for (const match of read('index.html').matchAll(/<script[^>]+src="([^"]+)"[^>]*>/g)) {
            const file = match[1].slice(1);
            if (file.startsWith('_next/static/chunks/') && !/webpack-|polyfills-/.test(file)) fixture.registerChunk(file);
        }
        for (const id of [4449, 2179]) fixture.registerChunk('_next/' + fixture.require.u(id));
        assert.ok(fixture.require(2179).VibeWidgetAnimation, 'native lazy Wave widget must initialize');
        assert.equal(fixture.require(913004), wave, 'layout and lazy animation must share one palette cache');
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
        assert.equal(track.isLegalRejected, false);
        assert.equal(track.isUnsafeLegal, false);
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

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function until(predicate, message) {
    for (let attempt = 0; attempt < 120; attempt++) {
        const value = predicate();
        if (value) return value;
        await delay(20);
    }
    assert.fail(message);
}
function nativeRender(fixture) {
    const { require, window } = fixture;
    const errors = [];
    const root = require(92755).createRoot(window.document.body.appendChild(window.document.createElement('main')), {
        onUncaughtError: error => errors.push(error),
    });
    function check() {
        if (errors.length) throw errors[0];
    }
    return {
        jsx: require(88800).jsx,
        root,
        errors,
        check,
        async wait(predicate, message) {
            return until(() => { check(); return predicate(); }, message);
        },
        close() { root.unmount(); fixture.close(); },
    };
}
function nativeProviders(fixture, render, { store, services = new Map(), messages = {}, language = 'en', children }) {
    const { require } = fixture;
    const { jsx } = render;
    const container = {
        get(key) {
            assert.ok(services.has(key), 'missing fixture service ' + String(key));
            return services.get(key);
        },
    };
    const compiled = Object.fromEntries(Object.entries(messages).map(([key, value]) => [key, [{ type: 0, value }]]));
    return jsx(require(41928).B.Provider, {
        value: container,
        children: jsx(require(72288).P.Provider, {
            value: store,
            children: jsx(require(81730).A, { locale: language, defaultLocale: language, messages: compiled, children }),
        }),
    });
}

test('legacy addon settings markup uses the actual native Button/Text/Icon CSS without replacing its action', async () => {
    const f = nativeWebpack({ route: 'settings.html', exposeBehavior: true });
    const ui = nativeRender(f);
    try {
        const { __testSettingsButton: Button, __testSettingsToggle: Toggle } = f.require(45983);
        const settingsCss = read('_next/static/css/762cf5945db90e63.css');
        const commonCss = read('_next/static/css/22c667b0d9a01a95.css');
        const aliases = new Map();
        for (const match of commonCss.matchAll(/:is\(\.([\w-]+)((?:, \.[\w-]+)+)\)/g)) {
            for (const [, old] of match[2].matchAll(/\.([\w-]+)/g)) {
                if (aliases.has(old)) assert.equal(aliases.get(old), match[1]);
                aliases.set(old, match[1]);
            }
        }
        // Render both neighbours in the real renderer. Use synthetic text, never the addon's DB or its clear function.
        ui.root.render(ui.jsx('ul', {
            'data-test-id': 'SETTINGS_LIST',
            children: [
                ui.jsx('li', { children: ui.jsx(Toggle, { title: 'Offline', description: 'Offline description', onChange() {}, isChecked: false }) }, 'before'),
                ui.jsx('li', { children: ui.jsx(Button, { id: 'native-settings-button', title: 'Fixture title', description: 'Fixture description', onClick() {} }) }, 'after'),
            ],
        }));
        const native = await ui.wait(() => f.window.document.querySelector('#native-settings-button'), 'native settings button missing');
        const legacy = f.window.document.createElement('button');
        legacy.type = 'button';
        legacy.className = 'cpeagBA1_PblpJn8Xgtv UDMYhpDjiAFT3xUx268O dgV08FKVLZKFsucuiryn IlG7b1K0AD7E7AMx6F5p j1jXIVckFgZECecFzZMe qU2apWBO1yyEK0lZ3lPO BbCxxIjBGupN28bq2lSP et24Jf7pT_X9Fvc7TznR SettingsListButtonItem_root__3dtV2 SettingsListButtonItem_important__AcEon';
        legacy.innerHTML = '<span class="JjlbHZ4FaP9EAcR_1DxF iOlzvyUREgDkthkrx7Sf SettingsListButtonItem_contentContainer__jqoKg"><div class="SettingsListButtonItem_content___Opuo"><div class="_MWOVuZRvUQdXKTMcOPx LezmJlldtbHWqU7l1950 oyQL2RSmoNbNQf3Vc6YI V3WU123oO65AxsprotU9 Vi7Rd0SZWqD17F0872TB SettingsListButtonItem_title__npCza">Fixture title</div><div class="_MWOVuZRvUQdXKTMcOPx SehSa7OyRpC2nzYTVb2Q _3_Mxw7Si7j2g4kWjlpR SettingsListButtonItem_description__g8_Ba">Fixture description</div></div><svg class="J9wTKytjOWG73QMoN5WP RBoEbyJKP5rEtLsXM1ji SettingsListButtonItem_icon__WULZ1 UwnL5AJBMMAp6NwMDdZk" focusable="false" aria-hidden="true"></svg></span>';
        const row = f.window.document.createElement('li');
        row.append(legacy);
        native.closest('li').before(row);
        const structures = ['', '[class*="SettingsListButtonItem_contentContainer"]', '[class*="SettingsListButtonItem_title"]', '[class*="SettingsListButtonItem_description"]', 'svg'];
        for (const selector of structures) {
            const l = selector ? legacy.querySelector(selector) : legacy;
            const n = selector ? native.querySelector(selector) : native;
            assert.ok(l && n, selector);
            for (const name of l.classList) {
                if (name.startsWith('SettingsListButtonItem_')) {
                    assert.ok(n.classList.contains(name));
                    continue;
                }
                const alias = aliases.get(name);
                assert.ok(alias, name + ' legacy primitive not covered');
                // The old addon used secondary text rather than the native primary variant, both transparent and styled.
                if (name !== 'UDMYhpDjiAFT3xUx268O') assert.ok(n.classList.contains(alias), name + ' does not match the real native primitive');
            }
        }
        assert.match(commonCss, /:is\(\._root_secondary_text_[\w-]+, \.UDMYhpDjiAFT3xUx268O\)\s*\{\s*background: none;/);
        assert.match(commonCss, /:is\(\._root_size_xs_[\w-]+, \.UwnL5AJBMMAp6NwMDdZk\)\s*\{\s*height: var\(--ym-icon-size-xs\);\s*width: var\(--ym-icon-size-xs\);/);
        assert.match(settingsCss, /SettingsListButtonItem_important[\w-]+:focus-visible/);
        let actions = 0;
        legacy.addEventListener('click', () => actions++);
        legacy.click();
        legacy.disabled = true;
        legacy.click();
        assert.equal(actions, 1);
        assert.equal(legacy.querySelector('svg').getAttribute('aria-hidden'), 'true');
        row.remove();
        ui.check();
    } finally { ui.close(); }
});

test('the real release-notes observer renders native notes, switches to Overtone and handles an empty native list', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    const logErrors = [];
    const acknowledgements = [];
    try {
        const keys = require(4086);
        const services = new Map([
            [keys.Xc, { getLanguage: () => 'en', getDefaultLanguage: () => 'en', getDictionary: () => ({}), getAvailableLanguages: () => ['ru', 'en'], setLanguage() {} }],
            [keys.Zf, { error: (...args) => logErrors.push(args) }],
        ]);
        // The real MST model provides its actual modal, observable array, volatile source and actions.
        const model = require(50931).__testReleaseNotesModel.create({
            modal: {},
            translations: null,
            sortedDescReleaseNotesKeys: null,
        }, {});
        model.setTranslationsReleaseNotes({ 'desktop-release-notes.5.133.2': [{ type: 0, value: 'Native fixture note' }] });
        model.setSortedDescReleaseNotesKeys(['desktop-release-notes.5.133.2']);
        model.setOvertone({
            entries: [{ version: '1.7.0', date: '2026-12-25', paragraphs: ['Тест'], paragraphsEn: ['Overtone fixture note'] }],
            showOnStartup: true,
            currentVersion: '1.7.0',
        });
        model.modal.open();
        window.musicDesktop = { app: { markOvertoneReleaseNotesSeen: async version => { acknowledgements.push(version); } } };
        ui.root.render(nativeProviders(f, ui, {
            store: { releaseNotes: model }, services,
            messages: { 'desktop.release-notes-modal-title': 'Release notes', 'interface-actions.close': 'Close' },
            children: ui.jsx(require(51200).__testReleaseNotes, {}),
        }));
        await ui.wait(() => window.document.body.textContent.includes('Native fixture note'), 'native notes did not render');
        assert.equal(window.document.querySelector('[data-test-id="RELEASE_NOTES_VERSION"]').textContent, '5.133.2');
        assert.deepEqual(acknowledgements, [], 'native tab must not acknowledge Overtone notes');

        const overtone = [...window.document.querySelectorAll('button')].find(button => button.textContent === 'Overtone');
        assert.ok(overtone);
        overtone.click();
        await ui.wait(() => window.document.body.textContent.includes('Overtone fixture note'), 'Overtone notes did not render');
        assert.equal(model.source, 'overtone');
        await ui.wait(() => acknowledgements.length === 1, 'visible Overtone version must be acknowledged');
        assert.deepEqual(acknowledgements, ['1.7.0']);

        model.setSortedDescReleaseNotesKeys([]);
        const yandex = [...window.document.querySelectorAll('button')].find(button => button.textContent === 'Yandex Music');
        yandex.click();
        await ui.wait(() => window.document.body.textContent.includes('Yandex Music release notes are not available yet.'), 'empty native notes did not render');
        assert.equal(model.source, 'yandex');
        model.modal.close();
        await ui.wait(() => !window.document.querySelector('[data-test-id="RELEASE_NOTES_MODAL"]'), 'modal did not close');
        assert.deepEqual(logErrors, []);
        ui.check();
    } finally { ui.close(); }
});

test('native audio quality settings render both toggles, use native controls, and call only fake settings boundaries', async () => {
    const f = nativeWebpack();
    const ui = nativeRender(f);
    const { require, window } = f;
    const writes = [];
    const quality = require(16473).e.HIGH_QUALITY;
    const modal = { isOpened: true, close() {}, onOpenChange() {} };
    try {
        const keys = require(4086);
        const state = {
            settings: { isMobile: false },
            sonataState: { quality, setQuality(value) { writes.push(['quality', value]); } },
            user: { hasPlus: true, isAuthorized: true },
            quality: { modal },
            paywall: { modal },
        };
        window.musicDesktop = { runtime: { platform: 'win32' } };
        window.nativeSettings = {
            get(key) { return key === 'modSettings.nativeAudioOutput.enableYaspChunkTap' || key === 'modSettings.r128Normalization'; },
            async set(key, value) { writes.push([key, value]); },
        };
        window.nativeAudioOutput = {
            async getWasapiExclusiveStatus() { return { available: true, supported: true, outputEnabled: false, yaspTapEnabled: true }; },
            async setWasapiExclusiveOutputEnabled(value) { writes.push(['wasapi', value]); },
        };
        const equalizer = {
            isAvailable: true, isEnabled: false, currentPreset: { preamp: 1, frequencies: [] },
            setEnabled() {}, changeAmp() {}, changePreamp() {},
        };
        ui.root.render(nativeProviders(f, ui, {
            store: state,
            services: new Map([[keys.oo, { get: () => null, set() {} }]]),
            messages: { 'player-actions.audio-quality': 'Audio quality', 'interface-actions.close-quality-settings': 'Close', 'equalizer.title': 'Equalizer' },
            children: ui.jsx(require(18052).i.Provider, {
                value: equalizer,
                children: ui.jsx(require(24437).e, {}),
            }),
        }));
        const normalizer = await ui.wait(() => window.document.querySelector('button[aria-label="Нормализация громкости"]'), 'R128 control did not render');
        const wasapi = await ui.wait(() => {
            const node = window.document.querySelector('button[aria-label="WASAPI Exclusive"]');
            return node && !node.disabled && node.getAttribute('aria-disabled') !== 'true' ? node : null;
        }, 'WASAPI control did not become available');
        assert.deepEqual(writes, [], 'render must not change any settings');
        normalizer.click();
        await ui.wait(() => writes.length === 1, 'R128 toggle did not write setting');
        await ui.wait(() => !wasapi.disabled && wasapi.getAttribute('aria-disabled') !== 'true', 'WASAPI toggle remained pending');
        wasapi.click();
        await ui.wait(() => writes.length === 2, 'WASAPI toggle did not write setting');
        assert.deepEqual(writes, [['modSettings.r128Normalization', false], ['wasapi', true]]);
        ui.check();
    } finally { ui.close(); }
});

test('rendering the real album download item is side-effect-free until a click on a synthetic album', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    const calls = [];
    try {
        const album = require(24739).J.create({ id: 42, title: 'Synthetic album', type: 'album', artists: [] }, {
            albumResource: {
                async getAlbumWithTracksIds(params) {
                    calls.push(['query', params.albumId, params.resumeStream]);
                    return { volumes: [[{ id: '101' }, null], [{ id: '102' }, {}]] };
                },
            },
            modelActionsLogger: { error(error) { throw error; } },
        });
        window.musicDesktop = { pulsesync: { downloads: { tracks(ids, type, title) {
            calls.push(['download', Array.from(ids), type, title]);
        } } } };
        ui.root.render(ui.jsx(require(60756).__testDownloadAlbum, { album }));
        const button = await ui.wait(() => window.document.querySelector('button[role="menuitem"]'), 'album menu did not render');
        assert.deepEqual(calls, [], 'opening the menu must never query or download tracks');
        button.click();
        await ui.wait(() => calls.length >= 2, 'album action did not dispatch');
        assert.deepEqual(calls, [['query', 42, false], ['download', ['101:42', '102:42'], 'album', 'Synthetic album']]);
        ui.check();
    } finally { ui.close(); }
});

test('native Wave palette hook and artwork gradient render with empty, disabled, paused and playing states in both themes', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    try {
        const wave = require(913004);
        const nativeGradient = require(51506);
        const redPixels = new Uint8ClampedArray(32 * 32 * 4);
        const grayPixels = new Uint8ClampedArray(redPixels.length);
        for (let index = 0; index < redPixels.length; index += 4) {
            redPixels.set([215, 54, 43, 255], index);
            grayPixels.set([100, 100, 100, 255], index);
        }
        const red = wave.__testSampleCover(redPixels);
        const gray = wave.__testSampleCover(grayPixels);
        assert.equal(wave.__testSampleCover(new Uint8ClampedArray(redPixels.length)), null);
        assert.ok(red.primary.s > 0);
        assert.equal(gray.primary.s, 0);
        assert.equal(wave.getWaveCoverUri({ coverUri: 'track-fixture', mainAlbum: { coverUri: 'album-fixture' } }, false), 'album-fixture');
        assert.equal(wave.getWaveCoverUri({ coverUri: 'track-fixture', mainAlbum: { coverUri: 'album-fixture' } }, true), 'track-fixture');

        // Native React hooks and palette functions are used unchanged; fixture data contains no remote artwork or audio.
        function Preview({ enabled, track, playing, isLight, sampled }) {
            const pending = wave.useWaveCoverPalette(track, false, enabled);
            const nativePalette = nativeGradient.OH(track?.averageColor);
            const gradient = wave.getWaveCoverGradient(sampled || pending, playing,
                playing ? nativePalette.primaryStops : nativePalette.primaryDarkIdleStops, isLight);
            return ui.jsx('div', { id: 'wave-fixture', 'data-gradient': JSON.stringify(gradient) });
        }
        async function preview(params) {
            ui.root.render(ui.jsx(Preview, params));
            await delay(60);
            ui.check();
            const node = window.document.querySelector('#wave-fixture');
            assert.ok(node);
            const stops = JSON.parse(node.getAttribute('data-gradient'));
            assert.equal(stops.length, 16);
            assert.ok(stops.every(stop => typeof stop === 'string' && !/undefined|NaN/.test(stop)));
            return stops;
        }
        const empty = await preview({ enabled: true, track: null, playing: false, isLight: false });
        const disabled = await preview({ enabled: false, track: { averageColor: '#222222' }, playing: false, isLight: false });
        assert.notDeepEqual(empty, disabled);
        const playing = await preview({ enabled: true, track: { averageColor: '#aa2233' }, sampled: red, playing: true, isLight: false });
        const paused = await preview({ enabled: true, track: { averageColor: '#aa2233' }, sampled: red, playing: false, isLight: false });
        assert.notDeepEqual(playing, paused);
        const light = await preview({ enabled: true, track: { averageColor: '#888888' }, sampled: gray, playing: true, isLight: true });
        assert.ok(light.every(stop => stop.includes('#f5f4f1')));
        const fallbackLight = await preview({ enabled: false, track: null, playing: false, isLight: true });
        assert.ok(fallbackLight.every(stop => stop.includes('#f5f4f1')));
    } finally { ui.close(); }
});

test('native FadeEffect schedules audio-clock curves and detaches automation on disable without playing audio', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const { require, window } = f;
    const commands = [];
    const errors = [];
    let effect;
    try {
        const element = Object.assign(new window.EventTarget(), {
            currentTime: 0, volume: 1, paused: false, seeking: false, playbackRate: 1,
        });
        const context = Object.assign(new window.EventTarget(), { currentTime: 10, state: 'running' });
        const gain = {
            value: 1,
            cancelScheduledValues(time) { commands.push(['cancel', time]); },
            setValueAtTime(value, time) { this.value = value; commands.push(['set', value, time]); },
            setValueCurveAtTime(curve, start, duration) { commands.push(['curve', curve[0], curve.at(-1), start, duration]); },
        };
        effect = new (require(99295).__testFadeEffect)({
            target: { audioElement: element, context, gainNode: { gain } },
            hooks: { afterError: { promise(error) { errors.push(error); } } },
            config: { useVolumeForAudioEffect: false, useWorker: false },
        });
        await delay(20);
        effect.setFadeParams({ inStart: 0, inStop: 4, outStart: 6, outStop: 10, pulseSyncCurve: 'equalPower' });
        effect.enableFadeIn();
        assert.deepEqual(commands.at(-1), ['curve', 0, 1, 10, 4], 'initial native gain curve must be scheduled');
        element.currentTime = 2;
        element.dispatchEvent(new window.Event('seeked'));
        const seek = commands.at(-1);
        assert.equal(seek[0], 'curve');
        assert.ok(Math.abs(seek[1] - Math.SQRT1_2) < 0.0001);
        assert.equal(seek[4], 2);

        element.paused = true;
        element.dispatchEvent(new window.Event('pause'));
        assert.equal(commands.at(-1)[0], 'set');
        element.paused = false;
        element.playbackRate = 2;
        element.dispatchEvent(new window.Event('playing'));
        assert.equal(commands.at(-1)[4], 1, 'resumed curve follows playback rate');
        effect.disable();
        const count = commands.length;
        element.dispatchEvent(new window.Event('seeked'));
        assert.equal(commands.length, count, 'disabled effect must unsubscribe');

        element.currentTime = 6;
        element.playbackRate = 1;
        effect.enableFadeOut();
        assert.deepEqual(commands.at(-1), ['curve', 1, 0, 10, 4]);
        assert.deepEqual(errors, []);
    } finally { effect?.disable(); f.close(); }
});

async function nativeAddonMenu(kind) {
    const createdPlaylist = kind === 'playlist';
    const f = nativeWebpack({ exposeBehavior: createdPlaylist, route: createdPlaylist ? 'collection/playlists/created.html' : 'index.html' });
    const ui = nativeRender(f);
    const { require, window } = f;
    const contexts = [], actions = [], closes = [];
    try {
        const keys = require(4086);
        const modal = { isOpened: false, close() {}, open() {}, onOpenChange() {} };
        const album = {
            id: 42, title: 'Synthetic album', type: 'album', artists: [], artistName: 'Synthetic',
            isAvailable: true, isLiked: false, isPinned: false, isNonMusic: false, seeds: [], trailer: null,
            artistId: 1, trackCount: 2, toggleLike() {}, togglePin() {},
        };
        const track = {
            id: '123', albumId: 42, albums: [{ id: 42 }], title: 'Synthetic track', type: 'track',
            artists: [], isAvailable: true, isLiked: false, isDisliked: false, isNonMusic: false, seeds: [], trailer: null,
            toggleLike() {}, toggleDislike() {},
        };
        const playlist = {
            id: 42, kind: 42, uid: 7, uuid: 'fixture-uuid', url: '/playlists/fixture-uuid',
            title: 'Synthetic playlist', isAvailable: true, isLiked: false, isPinned: false, isNonMusic: false,
            seeds: [], trailer: null, tracksCount: 2, toggleLike() {}, togglePin() {}, downloadToFile() { actions.push('download'); },
        };
        const store = {
            settings: { isMobile: false },
            sonataState: { entityMeta: null, isVibeContext: false },
            user: { hasPlus: true, isAuthorized: true },
            paywall: { modal }, quality: { modal }, familyInvite: { modal },
            modals: { buySubscriptionModal: modal },
            album: { id: 42, meta: album },
            albumCPA: { isPlusCPAEnabled: () => false, isPlusCPAPlayerBarEnabled: () => false },
            experiments: { checkExperiment: () => false }, fullscreenPlayer: { isOpened: false },
            trailer: {}, slam: { isOfflineModeEnabled: false }, library: {}, vibe: {}, advert: {}, freeAccess: {},
            location: { tld: 'ru' }, currentTrackInfo: {}, trackComplaint: {}, trackLyrics: {},
            playlist: { filters: { activeFilter: null } }, track: {}, artist: {},
        };
        window.pulsesyncApi = {
            injectNativeSlotItems(slot, items, options) {
                contexts.push([slot, JSON.parse(JSON.stringify(options.eventDetail))]);
                return [...items, options.renderItem({
                    key: 'synthetic-slot', payload: { label: 'Fixture addon', icon: 'download' },
                    activate() { actions.push('activate'); },
                })];
            },
        };
        const Component = kind === 'track' ? require(11534)._ :
            kind === 'album' ? require(60756).x : require(43861).__testCreatedPlaylistMenu;
        ui.root.render(nativeProviders(f, ui, {
            store,
            services: new Map([
                [keys.oo, { get: () => null, set() {} }],
                [keys.V4, { webHost: 'example.invalid' }],
                [keys.SX, 'production'],
            ]),
            children: ui.jsx(Component, {
                [kind]: kind === 'track' ? track : kind === 'album' ? album : playlist,
                placement: 'bottom', open: true,
                onOpenChange(value) { closes.push(value); },
                children: ui.jsx('button', { children: 'Options' }),
            }),
        }));
        const addon = await ui.wait(() => [...window.document.querySelectorAll('button')].find(button => button.textContent === 'Fixture addon'), 'native addon menu did not render');
        const context = contexts[0][1];
        assert.equal(contexts[0][0], kind + 'ContextMenu');
        if (kind === 'track') {
            assert.deepEqual(context, { id: '123', url: '/album/42/track/123', albumId: '42', title: 'Synthetic track' });
        } else if (kind === 'album') {
            assert.equal(context.id, '42');
            assert.ok(context.url.startsWith('/album/42?'));
            assert.equal(context.title, 'Synthetic album');
            const before = contexts.length;
            window.document.dispatchEvent(new window.CustomEvent('pulsesync:native-slot-change', { detail: 'albumContextMenu' }));
            await ui.wait(() => contexts.length > before, 'album menu did not refresh its native slot');
        } else {
            assert.deepEqual(context, { id: '42', uuid: 'fixture-uuid', url: '/playlists/fixture-uuid', title: 'Synthetic playlist' });
            const download = [...window.document.querySelectorAll('button')].find(button => button.textContent === 'Скачать в файл');
            assert.ok(download); assert.deepEqual(actions, []); download.click();
            await ui.wait(() => actions.includes('download'), 'playlist download action did not fire');
        }
        addon.click();
        await ui.wait(() => actions.filter(action => action === 'activate').length === 1 && closes.includes(false), 'native addon did not activate and close menu');
        ui.check();
    } finally { ui.close(); }
}
test('real track menu works without a native player, sends track context and closes rather than calling placement', async () => nativeAddonMenu('track'));
test('real album menu uses its pathname, refreshes the addon slot and activates menu action', async () => nativeAddonMenu('album'));
test('created-playlists route sends the actual playlist data rather than the close callback', async () => nativeAddonMenu('playlist'));

test('native artist metadata addon renderer uses the real header CSS and renders a populated or empty slot', async () => {
    const f = nativeWebpack({ exposeBehavior: true, route: 'artist.html' });
    const ui = nativeRender(f);
    try {
        const render = f.require(79923).__testArtistHeaderItem;
        assert.equal(render({ key: 'empty', payload: {} }), null);
        const item = render({ key: 'artist-addon', payload: { text: 'Synthetic artist detail', label: 'Detail', icon: 'users' } });
        assert.ok(item.props.className.includes('label'), 'the artist header stylesheet must supply label styles');
        ui.root.render(item);
        const node = await ui.wait(() => f.window.document.querySelector('[data-pulsesync-addon-header-item="meta"]'), 'artist header metadata did not render');
        assert.equal(node.getAttribute('aria-label'), 'Detail');
        assert.equal(node.textContent, 'Synthetic artist detail');
        ui.check();
    } finally { ui.close(); }
});

test('actual DefaultLayout render body computes home chrome and Wave styles with native pathname and theme providers', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    try {
        const layout = require(40186).__testLayoutBody;
        const main = require(4370).Z.main.href;
        const themes = require(8655).S;
        let enabled = false;
        window.nativeSettings = { get: () => enabled };
        const frame = {
            settings: { isMobile: false, isWindowsApplication: true, isLinuxApplication: false, isMacOSApplication: false },
            redAlert: { isVisible: false }, communication: { list: null }, paywall: { isPassed: true },
            user: { hasPlus: false }, advertBanners: { banners: { brandedEntityAxeBanner: { isVisible: false } } },
            sonataState: { isPlaying: false, isPaused: false, isVibeContext: false, entityMeta: null },
            experiments: { checkExperiment: () => false }, words: { bigCardPanel: { isOpened: false } },
            lumen: { isEnabled: false }, main: { isNewWaveTabEnabled: true },
            vibe: { isShuffleVibe: false }, wheel: { isCurrentBackToMyWaveQ2V: false, items: [] },
        };
        // Execute the actual native observer's layout callback with React hooks/context intact.
        // Capture the child layout props rather than starting the whole account-dependent navigation/player shell.
        function Inspect() {
            const node = layout({ className: 'fixture', children: ui.jsx('span', { children: 'Home content' }) });
            return ui.jsx('div', {
                id: 'layout-result', 'data-class': node.props.rootClassName,
                'data-wave': String(node.props.isNewWaveMainTabActive),
                'data-style': JSON.stringify(node.props.rootStyle ?? {}),
                children: node.props.children[0],
            });
        }
        async function render(pathname, theme, patch = {}) {
            Object.assign(frame.sonataState, patch);
            ui.root.render(ui.jsx(require(58391).PathnameContext.Provider, {
                value: pathname,
                children: ui.jsx(require(69704).D.Provider, {
                    value: { theme, setTheme() {} },
                    children: ui.jsx(require(72288).P.Provider, { value: frame, children: ui.jsx(Inspect, {}) }),
                }),
            }));
            await delay(50);
            ui.check();
            const element = window.document.querySelector('#layout-result');
            assert.ok(element);
            const style = JSON.parse(element.dataset.style);
            return { wave: element.dataset.wave === 'true', classes: element.dataset.class, values: Object.values(style) };
        }
        const empty = await render(main, themes.Dark);
        assert.equal(empty.wave, true);
        assert.equal(empty.values.length, 16);
        assert.ok(empty.classes.includes('fixture'));
        const playing = await render(main, themes.Dark, { isPlaying: true, isVibeContext: true, entityMeta: { averageColor: '#c03040' } });
        assert.equal(playing.values.length, 16);
        assert.notDeepEqual(playing.values, empty.values);
        enabled = true;
        const light = await render(main, themes.Light);
        assert.ok(light.classes.includes('Overtone_waveLight'));
        assert.equal(light.values.length, 16);
        assert.ok(light.values.every(value => value.includes('#f5f4f1')));
        const browse = await render('/collection', themes.Light);
        assert.equal(browse.wave, false);
        assert.deepEqual(browse.values, []);
        assert.ok(!browse.classes.includes('Overtone_waveLight'));
    } finally { ui.close(); }
});

test('actual My Wave controls render with no track and a loaded track, use the sonata state for shuffle and repeat, and open fullscreen', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    try {
        const mode = require(28692).pM;
        const calls = [];
        let repeat = mode.NONE, shuffle = false;
        // A fake audio boundary provides state/actions, not playback. All deployed Wave and sonata hooks run.
        const player = {
            state: {
                currentContext: { value: null, onChange() { return () => {}; } },
                playerState: { event: { onChange() { return () => {}; } } },
            },
            getState() { return { queueState: { shuffle: { value: shuffle }, repeat: { value: repeat } } }; },
            toggleShuffle() { shuffle = !shuffle; calls.push(['shuffle', shuffle]); },
            setRepeatMode(value) { repeat = value; calls.push(['repeat', value]); },
            moveForward() { calls.push(['next']); }, moveBackward() { calls.push(['previous']); },
            togglePause() { calls.push(['pause']); },
        };
        const modal = { isOpened: false, close() {}, open() {}, onOpenChange() {} };
        const syncLyrics = {
            currentTrackId: null, lines: [], getData() {}, prefetchNextTrack() {},
            hasLyricsForTrack: () => false, isLoadingForTrack: () => false,
        };
        const store = {
            settings: { isMobile: false },
            sonataState: {
                entityMeta: null, isGenerativeContext: false, canShuffle: true, canChangeRepeatMode: true,
                shuffle: false, repeatMode: mode.NONE, isPlaying: false, canMoveBackward: true, canMoveForward: true, isVibeContext: false,
            },
            user: { hasPlus: true, isAuthorized: true }, paywall: { modal }, quality: { modal },
            modals: { buySubscriptionModal: modal }, familyInvite: { modal },
            album: { id: 42, meta: null }, albumCPA: { isPlusCPAEnabled: () => false, isPlusCPAPlayerBarEnabled: () => false },
            experiments: { checkExperiment: () => false },
            fullscreenPlayer: { isOpened: false, syncLyrics, showSyncLyrics() {}, hideSyncLyrics() {},
                open() { calls.push(['fullscreen']); }, close() {}, autoHideSyncLyrics() {}, restoreSyncLyricsForTrack() {} },
            trailer: {}, slam: { isOfflineModeEnabled: false }, library: {}, vibe: { meta: null },
            advert: { isAdvertShown: false }, freeAccess: { isVibeStartRestricted: false },
            freePlayerAccess: { shownRestrictionModal: null, showRestrictionModal() {}, hideRestrictionModal() {} },
            location: { tld: 'ru' },
        };
        const keys = require(4086);
        function render(sonataPatch) {
            ui.root.render(nativeProviders(f, ui, {
                store: { ...store, sonataState: { ...store.sonataState, ...sonataPatch } },
                services: new Map([[keys.oo, { get: () => null, set() {} }], [keys.V4, { webHost: 'example.invalid' }], [keys.Zf, { error() {} }]]),
                children: ui.jsx(require(21450).I.Provider, {
                    value: {},
                    children: ui.jsx(require(18052).i.Provider, {
                        value: { isAvailable: false, isEnabled: false },
                        children: ui.jsx(require(9630).G.Provider, {
                            value: player,
                            children: ui.jsx(require(99931).__testWaveControls, {
                                presentation: { playButtonVariant: 'inline', shouldShowTrackInfo: false, shouldShowArtists: false,
                                    shouldShowArtistsWithTrackTitle: false, shouldKeepMobileSpacingOnPause: false },
                            }),
                        }),
                    }),
                }),
            }));
        }
        const button = name => window.document.querySelector('button[aria-label="' + name + '"]');
        render({});
        const full = await ui.wait(() => button('player-actions.fullscreen-button'), 'Wave control row did not render');
        assert.equal(full.disabled, true);
        assert.ok(button('player-actions.shuffle'));
        assert.ok(button('player-actions.repeat'));
        assert.deepEqual(calls, [], 'initial empty state must not start playback');

        render({ entityMeta: { id: 'synth', title: 'Synthetic track', artists: [], isNonMusic: false, mainAlbum: null } });
        await ui.wait(() => button('player-actions.fullscreen-button') && !button('player-actions.fullscreen-button').disabled, 'fullscreen control did not enable');
        button('player-actions.shuffle').click();
        button('player-actions.repeat').click();
        button('player-actions.fullscreen-button').click();
        await ui.wait(() => calls.length >= 3, 'Wave controls did not dispatch');
        assert.deepEqual(calls, [['shuffle', true], ['repeat', mode.CONTEXT], ['fullscreen']]);

        render({ isGenerativeContext: true, entityMeta: { id: 'synth', title: 'Synthetic track' } });
        await ui.wait(() => !button('player-actions.shuffle') && !button('player-actions.repeat'), 'generative controls must hide native shuffle/repeat');
        ui.check();
    } finally { ui.close(); }
});

test('native Wave and MainPage observer bodies execute using the actual theme, route and animation configuration', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    try {
        const keys = require(4086);
        const themes = require(8655).S;
        const bodies = require(99931);
        const store = {
            settings: { isMobile: false },
            sonataState: { entityMeta: null, isGenerativeContext: false, isPlaying: false, isVibeContext: false },
            user: { hasPlus: true, isAuthorized: true }, library: {}, paywall: { modal: {} },
            experiments: { checkExperiment: () => false }, words: { bigCardPanel: { isOpened: false, close() {} } },
            lumen: { isEnabled: false }, wheel: { items: [], hasVibePagePlaybackStartedInSession: false },
            vibe: { meta: null, isShuffleVibe: false }, main: { isNewWaveTabEnabled: true,
                landing: { isResolved: false, reset() {} }, entryPoint: { isEnabled: false, isNeededToLoad: false }, reset() {} },
            releaseNotes: { isReady: false }, fullscreenVideoPlayer: {}, quality: { modal: { open() {} } },
        };
        window.Ya = { Rum: { spa: { makeSpaSubPage() {}, startDataLoading() {}, getLastSpaSubPage() { return null; } } } };
        window.nativeSettings = { get: key => key === 'modSettings.vibeAnimationEnhancement.useTrackCoverColors' };
        const router = { push() {}, replace() {}, back() {}, prefetch() {} };
        const services = new Map([[keys.Zf, {}], [keys.UB, null]]);
        function findProps(element, predicate) {
            if (Array.isArray(element)) {
                for (const child of element) { const result = findProps(child, predicate); if (result) return result; }
                return;
            }
            if (!element?.props) return;
            if (predicate(element.props)) return element.props;
            return findProps(element.props.children, predicate);
        }
        // Capture the real emitted React trees without mounting their lazy WebGL/audio/account-dependent descendants.
        function InspectWave() {
            const tree = bodies.__testWaveBody({ withWizardInvitations: false });
            const shaderProps = findProps(tree, props => 'coverPalette' in props && 'isLight' in props);
            assert.ok(shaderProps, 'the real Wave render must pass a palette and the actual theme to its shader branch');
            assert.ok(shaderProps.coverPalette);
            return ui.jsx('div', { id: 'wave-body', 'data-light': String(shaderProps.isLight) });
        }
        function InspectMain() {
            const tree = bodies.__testMainBody({ withWizardInvitations: false, withVideoModal: false });
            assert.ok(tree?.props.children, 'the main page must return its actual layout tree');
            return ui.jsx('div', { id: 'main-body' });
        }
        function render(Component, theme) {
            ui.root.render(nativeProviders(f, ui, {
                store, services,
                children: ui.jsx(require(92746).AppRouterContext.Provider, {
                    value: router,
                    children: ui.jsx(require(21450).I.Provider, {
                        value: {},
                        children: ui.jsx(require(69704).D.Provider, {
                            value: { theme, setTheme() {} }, children: ui.jsx(Component, {}),
                        }),
                    }),
                }),
            }));
        }
        render(InspectWave, themes.Dark);
        await ui.wait(() => window.document.querySelector('#wave-body[data-light="false"]'), 'dark Wave body did not render');
        render(InspectWave, themes.Light);
        await ui.wait(() => window.document.querySelector('#wave-body[data-light="true"]'), 'light Wave body did not render');
        render(InspectMain, themes.Light);
        await ui.wait(() => window.document.querySelector('#main-body'), 'MainPage body did not render');
        ui.check();
    } finally { ui.close(); }
});

test('native WASAPI Wave badge renders its device menu and selects only a synthetic active output', async () => {
    const f = nativeWebpack({ exposeBehavior: true });
    const ui = nativeRender(f);
    const { require, window } = f;
    const calls = [];
    try {
        window.nativeAudioOutput = {
            async listWasapiExclusiveDevices() {
                return [
                    { id: 'a', name: 'Synthetic speakers', state: 'active' },
                    { id: 'b', name: 'Synthetic headset', state: 'active' },
                    { id: 'c', name: 'Inactive output', state: 'disabled' },
                ];
            },
            async getSelectedWasapiExclusiveDeviceId() { return 'a'; },
            async selectWasapiExclusiveDevice(id) { calls.push(id); },
        };
        ui.root.render(ui.jsx(require(99931).__testWasapiBadge, { deviceName: 'Synthetic speakers' }));
        const trigger = await ui.wait(() => [...window.document.querySelectorAll('button')].find(button => button.getAttribute('aria-label')?.includes('Synthetic speakers')), 'WASAPI badge did not render');
        trigger.click();
        const option = await ui.wait(() => [...window.document.querySelectorAll('[role="menuitemradio"]')].find(button => button.textContent.includes('Synthetic headset')), 'active device did not appear');
        assert.ok(!window.document.body.textContent.includes('Inactive output'));
        assert.deepEqual(calls, []);
        option.click();
        await ui.wait(() => calls.length === 1, 'device selector did not dispatch');
        assert.deepEqual(calls, ['b']);
        ui.check();
    } finally { ui.close(); }
});

test('native addon Wave seed handler enforces authorization and restriction before passing validated seeds', () => {
    const f = nativeWebpack({ exposeBehavior: true });
    try {
        const create = f.require(99931).__testWaveSeedHandler;
        const calls = [];
        const actions = {
            playSeeds(seeds) { calls.push(['seeds', Array.from(seeds)]); },
            playDefault() { calls.push(['default']); },
            showRestriction() { calls.push(['restricted']); },
        };
        create({ ...actions, isAuthorized: false, isRestricted: false })({ seed: 'fixture' });
        create({ ...actions, isAuthorized: true, isRestricted: true })({ seed: 'fixture' });
        create({ ...actions, isAuthorized: true, isRestricted: false })({ seeds: ['one', '', null, 'two'] });
        create({ ...actions, isAuthorized: true, isRestricted: false })({ seeds: [] });
        assert.deepEqual(calls, [['restricted'], ['restricted'], ['seeds', ['one', 'two']], ['default']]);
    } finally { f.close(); }
});
