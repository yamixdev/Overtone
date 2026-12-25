const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const playlistRoute = path.resolve(__dirname, '../../src/app/_next/static/chunks/app/(product)/(app)/playlists');
function loadPlaylistRoute(playlistUuid) {
    const pages = fs.readdirSync(playlistRoute).filter((file) => /^page-.*\.js$/.test(file));
    assert.equal(pages.length, 1);
    const self = {};
    vm.runInNewContext(fs.readFileSync(path.join(playlistRoute, pages[0]), 'utf8'), { self });
    const factories = self.webpackChunk_N_E[0][1];
    const factory = Object.values(factories).find((module) => module.toString().includes('useSearchParams') && module.toString().includes('playlistUuid'));
    assert.equal(typeof factory, 'function');
    const exports = {};
    const received = [];
    const createElement = (_component, props) => {
        if (props?.playlistUuid !== undefined) received.push(props.playlistUuid);
        return props;
    };
    const dependencies = {
        88800: { jsx: createElement, jsxs: createElement },
        53548: { Suspense() {} },
        58390: {
            useSearchParams: () => new URLSearchParams(playlistUuid == null ? '' : { playlistUuid }),
            notFound: () => {
                throw new Error('NOT_FOUND');
            },
        },
        88894: {},
        93317: {},
        39608: {},
    };
    const mockRequire = (id) => dependencies[id] ?? {};
    mockRequire.d = (target, fields) => {
        for (const [key, getter] of Object.entries(fields)) Object.defineProperty(target, key, { get: getter });
    };
    mockRequire.r = () => {};
    mockRequire.n = () => () => ({});
    factory({}, exports, mockRequire);
    return { render: exports.default, received };
}

for (const uuid of [
    '123e4567-e89b-42d3-a456-426614174000',
    'ru.123e4567-e89b-42d3-a456-426614174000',
    'ru.018f1234-e89b-72d3-a456-426614174000',
    'RU.123e4567-e89b-12d3-0123-426614174000',
]) {
    test('playlist route forwards a correctly shaped UUID to its page: ' + uuid, () => {
        const route = loadPlaylistRoute(uuid);
        route.render();
        assert.deepEqual(route.received, [uuid]);
    });
}

for (const invalid of [null, '', 'not-a-uuid', 'r.123e4567-e89b-42d3-a456-426614174000', 'ru.123e4567-e89b-42d3-a456-42661417400z']) {
    test('playlist route rejects a malformed UUID without loading the page: ' + String(invalid), () => {
        const route = loadPlaylistRoute(invalid);
        assert.throws(route.render, /NOT_FOUND/);
        assert.deepEqual(route.received, []);
    });
}
