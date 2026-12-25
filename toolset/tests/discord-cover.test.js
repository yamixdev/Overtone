const assert = require('node:assert/strict');
const { test } = require('node:test');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.resolve(__dirname, '../../src/main/lib/discordRichPresence.js'), 'utf8');
function fixture() {
    const activities = [];
    class Client extends EventEmitter {
        user = { setActivity: async activity => activities.push(structuredClone(activity)) };
        async login() { this.emit('connected'); }
    }
    class Logger { info() {} debug() {} error() {} }
    const exports = {};
    vm.runInNewContext(source, {
        exports, URL, Date, setTimeout, clearTimeout,
        require(name) {
            if (name.endsWith('Logger.js')) return { Logger };
            if (name.endsWith('store.js')) return { get: () => ({ enable: true, fromYnison: true, reconnectInterval: 0 }) };
            if (name === '@xhayper/discord-rpc') return { Client, RPC_ERROR_CODE: { RATE_LIMITED: 1 } };
            throw Error('Unexpected dependency ' + name);
        },
    });
    async function flush() { await new Promise(resolve => setImmediate(resolve)); }
    const track = { id: 'song-1', title: 'Synthetic track', albums: [{ id: 'album-1', title: 'Synthetic album' }], durationMs: 120000 };
    async function play(fields, change = {}) {
        exports.discordRichPresence({ status: 'playing', progress: { position: 15 }, track: { ...track, ...fields }, ...change });
        await flush();
        return activities.at(-1);
    }
    return { exports, play, flush, activities };
}
test('Discord cover supports absolute, scheme-relative and template CDN URLs', async () => {
    const f = fixture();
    for (const [coverUri, expected] of [
        ['https://cover.example/art/%%', 'https://cover.example/art/400x400'],
        ['//cover.example/art/%%', 'https://cover.example/art/400x400'],
        ['cover.example/art/%%', 'https://cover.example/art/400x400'],
    ]) assert.equal((await f.play({ coverUri })).largeImageKey, expected);
});
test('valid track cover wins over a broken image, album artwork supplies missing cover', async () => {
    const f = fixture();
    assert.equal((await f.play({ coverUri: 'cover.example/t/%%', imageUrl: 'data:image/png;base64,abc' })).largeImageKey, 'https://cover.example/t/400x400');
    assert.equal((await f.play({ id:'song-2', albums:[{ id:'album-2', coverUri:'https://cover.example/a/%%' }] })).largeImageKey, 'https://cover.example/a/400x400');
});
test('late current-track cover updates replace the logo; transient missing metadata does not remove a working image', async () => {
    const f = fixture();
    assert.equal((await f.play({})).largeImageKey, undefined);
    assert.equal((await f.play({ coverUri:'cover.example/t/%%' })).largeImageKey, 'https://cover.example/t/400x400');
    assert.equal((await f.play({})).largeImageKey, 'https://cover.example/t/400x400');
    assert.equal((await f.play({ id:'next-song' })).largeImageKey, undefined, 'new song must never inherit old artwork');
    assert.equal((await f.play({ id:'next-song', coverUri:'https://cover.example/new/%%' })).largeImageKey, 'https://cover.example/new/400x400');
    assert.equal((await f.play({ id:'next-song', albums:[{ id:'different-album' }] })).largeImageKey, undefined);
});
test('Ynison RPC uses an already-qualified cover without duplicating https', async () => {
    const f = fixture();
    f.exports.fromYnisonState({rawData:{player_state:{player_queue:{current_playable_index:0,playable_list:[{title:'Synthetic remote',playable_id:'remote-song',cover_url_optional:'https://cover.example/remote/%%'}]},status:{paused:false,duration_ms:120000,progress_ms:3000}},devices:[]}});
    await f.flush();
    assert.equal(f.activities.at(-1).largeImageKey, 'https://cover.example/remote/400x400');
});
test('invalid remote URI falls back safely, generative artwork keeps its previous image priority', async () => {
    const f = fixture();
    const next = await f.play({ coverUri:'https://https://cover.example/art/%%', imageUrl:'https://u:secret@cover.example/private/%%', albums:[{id:'one',coverUri:'//cover.example/fallback/%%'}] });
    assert.equal(next.largeImageKey, 'https://cover.example/fallback/400x400');
    const generative = await f.play({ id:'generative-1', coverUri:'cover.example/track/%%', imageUrl:'https://cover.example/session/%%' });
    assert.equal(generative.largeImageKey, 'https://cover.example/session/400x400');
});
test('rapid metadata and song changes send only the latest song artwork through the RPC queue', async () => {
    const f = fixture();
    await f.play({ coverUri:'cover.example/first/%%' });
    const state = {status:'playing',track:{id:'second',title:'Second',coverUri:'cover.example/second/%%'}};
    f.exports.discordRichPresence(state);
    f.exports.discordRichPresence({ ...state, track:{id:'third',title:'Third'} });
    f.exports.discordRichPresence({ ...state, track:{id:'third',title:'Third',coverUri:'cover.example/third/%%'} });
    await f.flush();
    assert.equal(f.activities.at(-1).details, 'Third');
    assert.equal(f.activities.at(-1).largeImageKey, 'https://cover.example/third/400x400');
});
