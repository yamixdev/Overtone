const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const chunks = path.resolve(__dirname, '../../src/app/_next/static/chunks');
const copies = ['9110-d086cfa0eff083cf.js', 'app/(product)/(app)/music-history/page-69ee7895bd79528e.js', 'app/(product)/(app)/search/history/page-38d5b631fe1332c1.js'];
function factory(file,id) {
    const self = {};
    vm.runInNewContext(fs.readFileSync(path.join(chunks,file),'utf8'), { self });
    return self.webpackChunk_N_E[0][1][id];
}
function exportsOf(f, items) {
    const exports = {};
    const require = id => { assert.ok(id in items, `missing fixture dependency ${id}`); return items[id]; };
    require.d = (target,defs) => Object.defineProperties(target,Object.fromEntries(Object.entries(defs).map(([k,get]) => [k,{get}])));
    require.n = x => () => x;
    f({},exports,require);
    return exports;
}
function fixture(locale, response, clipboardFailure=false) {
    const writes=[], notices=[], logs=[], requests=[];
    let cancels=0;
    const serializer = exportsOf(factory('3594.50d160ad0c40e957.js',42028),{});
    class Base { createHttpOptions(t) { return t; } }
    const Resource = exportsOf(factory('3594.50d160ad0c40e957.js',83190),{9666:{X:Base},42028:serializer}).w;
    const waveResource = new Resource({ async put(url,options) {
        requests.push([url,JSON.parse(JSON.stringify(options.json))]);
        if (response) throw Object.assign(new Error('HTTP error'),{response});
        return { json: async () => ({shareId:'fixture-id'}) };
    }},{});
    const deps = {
        88800:{jsx:(_,props)=>props,jsxs:(_,props)=>props},84961:{PA:f=>f},74648:{},17392:{S7:{CONTEXT_MENU_SHARE_BUTTON:'fixture'}},19696:{},42551:{Dr:1},
        72288:{g:()=>({sharedVibe:{},user:{isAuthorized:true,hasPlus:true},paywall:{},slam:{networkStatus:{isOffline:false},isOfflineModeEnabled:false}})},43966:{},53548:{useRef:()=>({current:false})},50987:{A:()=>({locale,formatMessage:x=>x.id})},33580:{},80822:{ActionType:{Share:'share'},UserInteractionType:{Tap:'tap'}},46640:{D:()=>()=>{}},39499:{t:Error},18755:{c:f=>f},4086:{V4:1},41928:{N:()=>({get:()=>({webHost:'fixture.invalid'})})},65523:{U:()=>({error:e=>logs.push(e)})},29595:{u:{ERROR:'error',INFO:'info'}},74965:{l:()=>({notify:(props,options)=>notices.push([props.error, options.containerId])})},57448:{f:()=>({waveResource})},72131:{_:x=>x},202:{$:()=>({startClipboardWrite:()=>({copy:async id=>{if(clipboardFailure)throw Object.assign(new Error('Clipboard failure'),{response:new Response(JSON.stringify({error:'INVALID_PARAMETER',message:'Invalid or unsupported wave seed'}),{status:400})}); writes.push(id);},cancel:()=>cancels++})})},66943:{},24767:{},59304:{},51105:{},7665:{},
    };
    const menu=exportsOf(factory(copies[0],70134),deps).u;
    const seeds=['mood:happy','style:ornamental'];
    const click=menu({vibe:{seeds,isShareEnabled:true}}).onClick;
    return { click, requests, writes, notices, logs, seeds, get cancels(){return cancels;} };
}
const invalid={error:'INVALID_PARAMETER',message:'Invalid or unsupported wave seed'};
for (const locale of ['ru-RU','en-US']) test(`native share UI reports a rejected wave combination specifically in ${locale}`,async()=>{
    const response=new Response(JSON.stringify(invalid),{status:400});
    const f=fixture(locale,response);
    await f.click();
    assert.deepEqual(f.requests,[['wave/v1/shares',{seeds:f.seeds}]]);
    assert.equal(f.writes.length,0); assert.equal(f.cancels,1); assert.equal(f.logs.length,1);
    assert.equal(f.notices.length,1);
    assert.match(f.notices[0][0],locale.startsWith('ru')?/не поддерживает публикацию/:/does not support sharing/);
    assert.equal(response.bodyUsed,false,'clone must not consume the response for native diagnostics');
});
test('native wave share keeps success and unrelated errors unchanged',async()=>{
    for (const [response,clipboardFail] of [[new Response(JSON.stringify({error:'INVALID_PARAMETER',message:'other'}),{status:400}),false],[new Response(JSON.stringify(invalid),{status:403}),false],[null,true]]) {
        const f=fixture('en',response,clipboardFail); await f.click();
        assert.deepEqual(f.notices,[['error-messages.error-during-action','error']]); assert.equal(f.cancels,1); assert.equal(f.requests.length,1);
    }
    const f=fixture('en',null); await f.click();
    assert.deepEqual(f.requests,[['wave/v1/shares',{seeds:f.seeds}]]); assert.deepEqual(f.writes,['fixture-id']); assert.equal(f.cancels,0); assert.deepEqual(f.notices,[]);
});
test('all duplicate native menu modules preserve the same rejected-seed classifier and payload',()=>{
    const implementations=copies.map(file=>factory(file,70134).toString());
    const marker='// for PulseSync: BEGIN distinguish unsupported shared wave seeds from other failures';
    const end='// for PulseSync: END distinguish unsupported shared wave seeds from other failures';
    const get=s=>s.slice(s.indexOf(marker),s.indexOf(end));
    assert.ok(implementations[0].includes(marker));
    for (const s of implementations) {
        assert.equal(get(s),get(implementations[0]));
        assert.match(s,/await s\.createShare\(\{ seeds: \[\.\.\.t\.seeds\] \}\)/);
        assert.match(s,/shareRequest \? await pulseSyncUnsupportedWaveShare\(t\) : undefined/);
    }
});
