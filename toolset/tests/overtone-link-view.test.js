const assert = require('node:assert/strict');
const { test } = require('node:test');
const { JSDOM } = require('jsdom');

let createOvertoneLinkView;
try {
    ({ createOvertoneLinkView } = require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkView.ts'));
} catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
}

const snapshot = {
    enabled: true, available: true, online: true, ready: true, stale: false,
    activeDeviceId:'browser', transfer:'idle', canTakeOver:true,
    track:{ id:'t1', title:'Synthetic track', artist:'Synthetic artist', cover:'https://example.invalid/never-fetch',durationMs:120000,progressMs:30000,paused:false },
    devices:[
        { id:'browser',title:'Web Player (Chrome)',type:'WEB',active:true,online:true,local:false,canPlay:true },
        { id:'local',title:'Desktop',type:'WEB_DESKTOP',active:false,online:true,local:true,canPlay:true },
        { id:'phone',title:'Phone',type:'ANDROID',active:false,online:true,local:false,canPlay:true },
    ],
};

function fixture() {
    assert.equal(typeof createOvertoneLinkView,'function','Link view missing');
    const dom=new JSDOM('<!doctype html><html lang="ru"><head></head><body><button id="outside">outside</button></body></html>',{pretendToBeVisual:true,url:'https://example.invalid/'});
    let actions=0, refreshes=0;
    const view=createOvertoneLinkView(dom.window.document,{takeOver(){actions++;},refresh(){refreshes++;}});
    return {dom,view,doc:dom.window.document,get actions(){return actions},get refreshes(){return refreshes},
        render(value=snapshot,language='ru',visible=true){view.render(value,{visible,language,positionMs:30000});}};
}
test('Link view hides until opted in and visible, preserves one compact capsule and expands the device list', () => {
    const f=fixture();f.render({...snapshot,enabled:false});
    const host=f.doc.querySelector('[data-overtone-link]');
    assert.equal(host.hidden,true);
    f.render();assert.equal(host.hidden,false);
    const button=host.querySelector('[aria-controls]');
    assert.equal(button.getAttribute('aria-expanded'),'false');
    button.click();assert.equal(button.getAttribute('aria-expanded'),'true');
    const panel=f.doc.getElementById(button.getAttribute('aria-controls'));
    assert.equal(panel.hidden,false);
    assert.match(panel.textContent,/Web Player \(Chrome\)/);
    assert.match(panel.textContent,/Этот компьютер/);
    assert.match(panel.textContent,/только просмотр/i);
    assert.equal(panel.querySelectorAll('img').length,0,'must not load a new remote cover');
    f.render({...snapshot,devices:snapshot.devices.slice(0,2)});
    assert.equal(f.doc.querySelectorAll('[data-overtone-link]').length,1);
    assert.doesNotMatch(panel.textContent,/Phone/);
    f.render(snapshot,'ru',false);assert.equal(host.hidden,true);assert.equal(panel.hidden,true);
    f.view.destroy(); assert.equal(f.doc.querySelector('[data-overtone-link]'),null); f.dom.window.close();
});
test('Link view has language-specific status, progress, disabled actions and keyboard dismissal', () => {
    const f=fixture(); f.render(snapshot,'en');
    const host=f.doc.querySelector('[data-overtone-link]'), button=host.querySelector('[aria-controls]');
    button.click();const panel=f.doc.getElementById(button.getAttribute('aria-controls'));
    assert.match(panel.textContent,/Continue here/);
    assert.match(panel.textContent,/00:30/);
    assert.match(panel.textContent,/02:00/);
    const takeover=panel.querySelector('[data-link-action="takeover"]');
    assert.equal(takeover.disabled,false);
    // DOM/script clicks must not cause a real playback transfer.
    takeover.click();assert.equal(f.actions,0);
    f.render({...snapshot,canTakeOver:false,transfer:'requesting'},'en');
    assert.equal(takeover.disabled,true);assert.match(panel.textContent,/confirmation/i);
    f.render({...snapshot,canTakeOver:false,transfer:'timeout'},'en');
    assert.match(panel.textContent,/not confirmed/i);
    panel.dispatchEvent(new f.dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    assert.equal(panel.hidden,true);
    assert.equal(f.doc.activeElement,button);
    f.view.destroy();f.dom.window.close();
});
test('stale or unavailable observations never present a live device handoff as available', () => {
    const f=fixture();f.render({...snapshot,stale:true,canTakeOver:false},'ru');
    const host=f.doc.querySelector('[data-overtone-link]');
    host.querySelector('[aria-controls]').click();
    assert.match(host.textContent,/последние данные/i);
    assert.equal(host.querySelector('[data-link-action="takeover"]').disabled,true);
    f.render({...snapshot,online:false,ready:false,track:null,devices:[],canTakeOver:false},'ru');
    assert.match(host.textContent,/нет соединения/i);
    assert.doesNotMatch(host.textContent,/Synthetic track/);
    f.view.destroy();f.dom.window.close();
});
test('runtime mounts Link only in the main native player while enabled, hides it for fullscreen, and unsubscribes on disable', async () => {
    const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
    const {stripTypeScriptTypes}=require('node:module');
    const dom=new JSDOM('<!doctype html><html lang="en"><head></head><body></body></html>',{pretendToBeVisual:true,url:'https://example.invalid/'});
    let callback,nativeCallback,settingCallback,timers=0,commands=0,root={store:{fullscreenPlayer:{isOpened:false},fullscreenVideoPlayer:{isOpened:false}}};
    const settings={get:async key=>key.endsWith('.enabled')?false:undefined,onChange(listener){settingCallback=listener;return()=>{settingCallback=null;};}};
    dom.window.musicDesktop={pulsesync:{settings}};
    const source=fs.readFileSync(path.resolve(__dirname,'../../webModules/pulsesyncRuntime/src/features/overtoneLink.ts'),'utf8');
    const code=stripTypeScriptTypes(source).replace(/^import .*;\s*$/gm,'').replace(/^export /gm,'');
    const install=vm.runInNewContext(code+'\ninstallOvertoneLink',{
        ...require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkState.ts'),
        createOvertoneLinkView, getNativePlayerRoot:()=>root,observeNativePlayer(listener){callback=listener;return()=>{callback=null;};},
        window:dom.window,document:dom.window.document,setInterval(){timers++;return Symbol();},
        clearInterval(handle){if(handle)timers--;},
    });
    const dispose=install();
    const detach=dom.window.__OVERTONE_LINK_REGISTER_NATIVE__({
        localDeviceId:'local',subscribe(listener){nativeCallback=listener;listener({type:'connection',online:true});return()=>{nativeCallback=null;};},
        canTakeOver:()=>true,requestLocal(){commands++;return true;},readLocalState:()=>null,
    });
    await Promise.resolve();
    assert.equal(dom.window.document.querySelector('[data-overtone-link]'),null);
    settingCallback('modSettings.overtoneLink.enabled',true);
    const emptyHost=dom.window.document.querySelector('[data-overtone-link]');
    assert.equal(emptyHost.hidden,true,'the actual installed defaults hide an empty Link');
    settingCallback('modSettings.overtoneLink.remoteOnly',false);
    assert.equal(emptyHost.hidden,false);
    settingCallback('modSettings.overtoneLink.remoteOnly',true);
    assert.equal(emptyHost.hidden,true);
    nativeCallback({type:'state',ready:true,raw:{active_device_id_optional:'browser',devices:[{info:{device_id:'browser',type:'WEB',title:'Browser'},capabilities:{can_be_player:true}}],player_state:{player_queue:{entity_type:'PLAYLIST',current_playable_index:0,playable_list:[{playable_id:'t1',playable_type:'TRACK',title:'Synth title'}]},status:{paused:false,progress_ms:3000,duration_ms:10000,playback_speed:1}}}});
    const host=dom.window.document.querySelector('[data-overtone-link]');
    assert.equal(host.hidden,false);assert.match(host.textContent,/Synth title/);assert.equal(timers,1);
    root.store.fullscreenPlayer.isOpened=true;callback();assert.equal(host.hidden,true);
    root.store.fullscreenPlayer.isOpened=false;callback();assert.equal(host.hidden,false);
    root=null;callback();assert.equal(host.hidden,true);
    settingCallback('modSettings.overtoneLink.enabled',false);
    assert.equal(dom.window.document.querySelector('[data-overtone-link]'),null);
    assert.equal(nativeCallback,null);assert.equal(timers,0);assert.equal(commands,0);
    detach();dispose();assert.equal(settingCallback,null);assert.equal(dom.window.__OVERTONE_LINK_REGISTER_NATIVE__,undefined);
    dom.window.close();
});

test('ticks and device changes keep the anchor, local action, keyboard focus and unaffected rows', () => {
    const f=fixture();f.render();const host=f.doc.querySelector('[data-overtone-link]');
    const trigger=host.querySelector('[aria-controls]');trigger.click();
    const local=host.querySelector('[data-link-action="takeover"]');
    const remote=[...host.querySelectorAll('[role="listitem"]')].find(row=>row.textContent.includes('Web Player (Chrome)')), panel=host.querySelector('[role="dialog"]');
    assert.ok(remote);assert.ok(local.closest('[role="listitem"]'),'one local row, not a second CTA');
    local.focus();
    f.render({...snapshot,devices:snapshot.devices.map(d=>d.id==='phone'?{...d,online:false}:d)});
    assert.equal([...host.querySelectorAll('[role="listitem"]')].find(row=>row.textContent.includes('Web Player (Chrome)')),remote);
    assert.equal(f.doc.activeElement,local);
    f.render({...snapshot,track:{...snapshot.track,title:'Next song'}});
    assert.equal(host.querySelector('[aria-controls]'),trigger);
    assert.equal(host.querySelector('[data-link-action="takeover"]'),local);
    assert.match(panel.textContent,/Next song/);
    assert.doesNotMatch(trigger.textContent,/Next song/,'trigger identifies the device, not a second player');
    const icons=[...panel.querySelectorAll('svg use')].map(e=>e.getAttribute('href'));
    assert.ok(icons.includes('/icons/sprite.svg#close_xxs'));
    assert.ok(icons.includes('/icons/sprite.svg#reset_xxs'));
    f.doc.querySelector('#outside').focus();
    assert.equal(panel.hidden,true);
    assert.equal(f.doc.activeElement.id,'outside');
    f.view.destroy();f.dom.window.close();
});

test('missing local entry, paused transfers, stale state and pending ownership stay explicit', () => {
    const f=fixture();f.render({...snapshot,devices:snapshot.devices.filter(d=>!d.local),track:{...snapshot.track,paused:true}});
    const host=f.doc.querySelector('[data-overtone-link]');host.querySelector('[aria-controls]').click();
    const local=host.querySelector('[data-link-action="takeover"]');
    assert.equal(local.disabled,true,'an unlisted local device is not a target');
    f.render({...snapshot,track:{...snapshot.track,paused:true}});
    assert.equal(local.disabled,false);assert.match(local.textContent,/на паузе/i);
    f.render({...snapshot,stale:true,canTakeOver:false});
    assert.equal(local.disabled,true);assert.match(host.querySelector('[aria-controls]').textContent,/последние данные/i);
    f.render({...snapshot,canTakeOver:false,transfer:'confirming',activeDeviceId:'local',
        devices:snapshot.devices.map(d=>({...d,active:d.local}))},'en');
    assert.equal(local.disabled,true);assert.match(local.textContent,/confirm|waiting/i);
    assert.doesNotMatch(local.textContent,/playing here/i);
    f.render({...snapshot,canTakeOver:false,transfer:'timeout',activeDeviceId:'local',devices:snapshot.devices.map(d=>({...d,active:d.local}))},'en');
    assert.match(local.textContent,/not confirmed/i);assert.equal(host.dataset.playing,'false');
    f.render({...snapshot,activeDeviceId:null,track:null,devices:[],canTakeOver:false,stale:true},'en');
    assert.match(host.querySelector('[aria-controls]').textContent,/no active device reported by Ynison/i);
    f.view.destroy();f.dom.window.close();
});

test('auto capsule follows browser → this PC → browser, stays quiet at idle, and can be pinned', () => {
    const f=fixture(),host=f.doc.querySelector('[data-overtone-link]');
    const show=(state,remoteOnly=true)=>f.view.render(state,{visible:true,language:'ru',positionMs:30000,remoteOnly});
    const empty={...snapshot,activeDeviceId:null,track:null,devices:snapshot.devices.filter(d=>d.local)};
    show(empty);assert.equal(host.hidden,true);
    show(snapshot);assert.equal(host.hidden,false);
    const trigger=host.querySelector('[aria-controls]');trigger.click();
    const local={...snapshot,activeDeviceId:'local',devices:snapshot.devices.map(d=>({...d,active:d.local}))};
    show({...local,transfer:'confirming'});assert.equal(host.hidden,false);
    show({...local,transfer:'complete'});assert.equal(host.hidden,true);assert.equal(host.querySelector('[role=dialog]').hidden,true);
    show(snapshot);assert.equal(host.hidden,false);assert.equal(host.querySelector('[aria-controls]'),trigger);
    show({...snapshot,track:{...snapshot.track,paused:true}});assert.equal(host.hidden,false,'a paused remote track can be transferred at its last position');
    show({...snapshot,stale:true});assert.equal(host.hidden,true);
    show(empty,false);assert.equal(host.hidden,false);
    show(empty);assert.equal(host.hidden,true);
    f.view.destroy();f.dom.window.close();
});

test('pinned Link distinguishes an absent browser from a silent one without blaming the account', () => {
    const f=fixture(),host=f.doc.querySelector('[data-overtone-link]');
    const empty={...snapshot,activeDeviceId:null,track:null,canTakeOver:false,
        devices:snapshot.devices.filter(d=>d.type!=='WEB').map(d=>({...d,active:false}))};
    f.render(empty);host.querySelector('[aria-controls]').click();
    assert.match(host.textContent,/Браузер не появился в списке устройств Ynison/);
    assert.doesNotMatch(host.textContent,/Сейчас ничего не играет/);
    f.render({...empty,devices:snapshot.devices.map(d=>({...d,active:false}))},'en');
    assert.match(host.textContent,/Ynison lists the web player but reports no active device/);
    f.view.destroy();f.dom.window.close();
});

test('auto mode distinguishes a timed out local player from a confirmed transfer', (t) => {
    t.mock.timers.enable({apis:['Date'],now:1000});
    const f=fixture(),host=f.doc.querySelector('[data-overtone-link]');
    const state={...snapshot,activeDeviceId:'local',devices:snapshot.devices.map(d=>({...d,active:d.local})),canTakeOver:false};
    const show=transfer=>f.view.render({...state,transfer},{visible:true,language:'ru',positionMs:20000,remoteOnly:true});
    show('confirming');assert.equal(host.hidden,false);
    show('timeout');assert.equal(host.hidden,false,'an unconfirmed switch must not look successful');
    assert.match(host.querySelector('[aria-controls]').textContent,/Перенос не подтверждён/);
    t.mock.timers.tick(10000);show('timeout');assert.equal(host.hidden,true);
    f.view.destroy();f.dom.window.close();
});

test('paused remote capsule describes the last position, while locally controlled playback is not a remote handoff', () => {
    const f=fixture(),host=f.doc.querySelector('[data-overtone-link]');
    const show=s=>f.view.render(s,{visible:true,language:'ru',positionMs:30000,remoteOnly:true});
    show({...snapshot,track:{...snapshot.track,paused:true}});
    assert.equal(host.hidden,false);
    assert.equal(host.dataset.playing,'false');
    host.querySelector('[aria-controls]').click();
    assert.match(host.textContent,/на паузе/i);
    assert.equal(host.querySelector('[data-link-action="takeover"]').disabled,false);
    const local={...snapshot,activeDeviceId:'local',localPlayback:'playing',track:null,canTakeOver:false,
        devices:snapshot.devices.map(d=>({...d,active:d.local}))};
    show(local);assert.equal(host.hidden,true);
    f.render(local);host.querySelector('[aria-controls]').click();
    assert.match(host.textContent,/играет здесь/i);
    assert.doesNotMatch(host.textContent,/Synthetic track/);
    f.view.destroy();f.dom.window.close();
});
