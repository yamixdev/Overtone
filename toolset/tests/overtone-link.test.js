const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

let createOvertoneLinkController;
try {
    ({ createOvertoneLinkController } = require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkState.ts'));
} catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
}

const device = (id, type = 'WEB', options = {}) => ({
    info: { device_id: id, title: id, type, app_name: 'fixture' },
    capabilities: { can_be_player: true },
    is_offline: false,
    ...options,
});
const frame = ({ active = 'browser', track = 't1', writer = active, stamp = 1000, paused = false, devices = [device('browser'), device('local','WEB_DESKTOP')], progress = 20000 } = {}) => ({
    active_device_id_optional: active,
    devices,
    player_state: {
        player_queue: {
            entity_type: 'PLAYLIST',
            current_playable_index: 0,
            playable_list: [{ playable_id: track, playable_type: 'TRACK', title: 'Track '+track, cover_url_optional: 'fixture-cover' }],
            version: { device_id: writer, timestamp_ms: stamp },
        },
        status: { version: { device_id: writer, timestamp_ms: stamp }, paused, progress_ms: progress, duration_ms: 120000, playback_speed: 1 },
    },
});

function fixture() {
    assert.equal(typeof createOvertoneLinkController, 'function', 'Overtone Link controller has not been implemented');
    let now = 1000, localPosition = 20000, listener, requestCount = 0, subscriptions = 0, eligible = true, localReady = false, localTrack = 't1', localPaused = true, lastRequest;
    const timers = new Map(), controller = createOvertoneLinkController({
        now: () => now,
        schedule: (callback, delay) => { const key = Symbol(); timers.set(key, {callback, at:now+delay}); return key; },
        cancel: key => timers.delete(key),
    });
    const native = {
        localDeviceId: 'local',
        subscribe(callback) { subscriptions++; listener = callback; return () => { subscriptions--; if (listener === callback) listener = null; }; },
        canTakeOver: () => eligible,
        requestLocal: expected => { requestCount++; lastRequest = expected; return true; },
        readLocalState: () => ({ trackId: localTrack, paused: localPaused, ready: localReady, positionMs: localPosition }),
    };
    const detach = controller.attach(native);
    const emit = state => listener?.({ type: 'state', raw: state, ready: true });
    const advance = time => { now += time; for(const [key,timer] of [...timers]) if(timer.at <= now){timers.delete(key); timer.callback();} };
    return {
        controller,native,detach,emit,advance, get listener(){return listener}, get requests(){return requestCount}, get lastRequest(){return lastRequest}, get subscriptions(){return subscriptions},
        connected(){listener?.({type:'connection',online:true});},
        disconnected(){listener?.({type:'connection',online:false});},
        setEnabled(value){controller.setEnabled(value);},
        setEligible(value){eligible=value;},
        setPosition(value){localPosition=value;controller.refresh();},
        setLocalReady(value, track='t1', paused=!value){localReady=value;localTrack=track;localPaused=paused;controller.refresh();},
    };
}
function activeFixture(){
    const f=fixture();f.setEnabled(true);f.connected();f.emit(frame());return f;
}
test('Link is opt-in and clears all remote state and subscriptions on disable or account replacement', () => {
    const f=fixture();
    assert.equal(f.subscriptions,0);
    f.setEnabled(true); f.connected(); f.emit(frame());
    assert.equal(f.subscriptions,1);
    assert.equal(f.controller.getSnapshot().activeDeviceId,'browser');
    const oldListener=f.listener;
    f.setEnabled(false);
    assert.equal(f.subscriptions,0);
    assert.equal(f.controller.getSnapshot().track,null);
    oldListener({type:'state',raw:frame(),ready:true});
    assert.equal(f.controller.getSnapshot().track,null);
    f.setEnabled(true);f.connected();f.emit(frame()); f.detach();
    assert.equal(f.controller.getSnapshot().track,null);
});
test('read-only raw observer keeps fresh track and progress while passive and does not mistake last writer for active device', () => {
    const f=activeFixture();
    f.emit(frame({track:'t2',writer:'phone',stamp:2000,progress:40000,devices:[device('browser'),device('phone','ANDROID'),device('local','WEB_DESKTOP')]}));
    const s=f.controller.getSnapshot();
    assert.equal(s.activeDeviceId,'browser');
    assert.equal(s.track.id,'t2');
    assert.equal(s.track.progressMs,40000);
    assert.equal(s.devices.find(d=>d.id==='browser').active,true);
    assert.equal(s.devices.find(d=>d.id==='phone').active,false);
    assert.equal(f.requests,0);
});
test('obsolete raw status and queue from the same writer cannot replace a newer snapshot', () => {
    const f=activeFixture();
    f.emit(frame({track:'t2',stamp:3000,progress:30000}));
    f.emit(frame({track:'t1',stamp:2000,progress:1000}));
    assert.equal(f.controller.getSnapshot().track.id,'t2');
    assert.equal(f.controller.getSnapshot().track.progressMs,30000);
});
test('removed and offline devices replace the previous device list and block unsafe takeover', () => {
    const f=activeFixture();
    f.emit(frame({devices:[device('browser'),device('phone','ANDROID'),device('local','WEB_DESKTOP')]}));
    f.emit({devices:[device('browser','WEB',{is_offline:true}),device('local','WEB_DESKTOP')]});
    const s=f.controller.getSnapshot();
    assert.deepEqual(s.devices.map(d=>d.id).sort(),['browser','local']);
    assert.equal(s.devices.find(d=>d.id==='browser').online,false);
    assert.equal(f.controller.requestLocal(),false);
    assert.equal(f.requests,0);
});
test('an active-device change without matching track state clears the previous track', () => {
    const f=activeFixture();
    f.emit({active_device_id_optional:'phone',devices:[device('phone','ANDROID'),device('local','WEB_DESKTOP')]});
    assert.equal(f.controller.getSnapshot().track,null);
    assert.equal(f.controller.requestLocal(),false);
});
test('remote-to-local handoff sends exactly one request and waits for server ownership and local playback readiness', () => {
    const f=activeFixture();
    assert.equal(f.controller.requestLocal(),true);
    assert.equal(f.controller.requestLocal(),false);
    assert.equal(f.requests,1);
    assert.equal(f.controller.getSnapshot().activeDeviceId,'browser');
    assert.equal(f.controller.getSnapshot().transfer,'requesting');
    f.emit(frame({active:'local',stamp:2000}));
    assert.equal(f.controller.getSnapshot().transfer,'confirming');
    f.setLocalReady(true,'other');
    assert.equal(f.controller.getSnapshot().transfer,'confirming');
    f.setLocalReady(true,'t1');
    assert.equal(f.controller.getSnapshot().transfer,'complete');
    assert.equal(f.requests,1);
});
test('timeout never plays, retransmits or rolls back, and requires a fresh packet before another explicit try', () => {
    const f=activeFixture();
    f.controller.requestLocal();
    f.advance(10000);
    assert.equal(f.controller.getSnapshot().transfer,'timeout');
    assert.equal(f.controller.requestLocal(),false);
    assert.equal(f.requests,1);
    f.emit(frame({stamp:3000}));
    assert.equal(f.controller.requestLocal(),true);
    assert.equal(f.requests,2);
});
test('source changes, disconnects, stale data and unavailable eligibility abort or deny handoff', () => {
    const f=activeFixture();
    f.setEligible(false); assert.equal(f.controller.requestLocal(),false);
    f.setEligible(true); f.advance(105000); assert.equal(f.controller.requestLocal(),false);
    f.emit(frame({stamp:50000}));assert.equal(f.controller.requestLocal(),true);
    f.emit(frame({track:'different',stamp:51000}));
    assert.equal(f.controller.getSnapshot().transfer,'changed');
    f.disconnected(); assert.equal(f.controller.getSnapshot().track,null);
    assert.equal(f.controller.requestLocal(),false);
    assert.equal(f.requests,1);
});
test('a late server ownership update after timeout is not misreported as a completed transfer', () => {
    const f=activeFixture();f.controller.requestLocal();f.advance(10000);
    f.emit(frame({active:'local',stamp:50000}));f.setLocalReady(true);
    assert.equal(f.controller.getSnapshot().activeDeviceId,'local');
    assert.notEqual(f.controller.getSnapshot().transfer,'complete');
    assert.equal(f.requests,1);
});
test('native V1 device diff notices device removal even without volume, status or other changes', () => {
    const source=fs.readFileSync(path.resolve(__dirname,'../../src/app/_next/static/chunks/9622-e86dda9a709cf1fe.js'),'utf8');
    const start=source.indexOf('calculateDevicesDiff(e) {'),end=source.indexOf('calculateEntityIdDiff(e) {',start);
    assert(start>=0&&end>start);
    const method=vm.runInNewContext('({'+source.slice(start,end).trim()+'})').calculateDevicesDiff;
    const a=device('browser'),b=device('phone','ANDROID');
    const native={state:{devices:[a,b]},options:{deviceConfig:{info:{device_id:'local'}}},diff:{}};
    method.call(native,{newState:{devices:[a]}});
    assert.equal(native.diff.devices.length,1);
    assert.equal(native.diff.devices[0].info.device_id,'browser');
    assert.equal(native.diff.changedConnectionStatusDevice.is_offline,true);
});
function nativeAdapter() {
    const source=fs.readFileSync(path.resolve(__dirname,'../../src/app/_next/static/chunks/app/(product)/layout-96e01d0e5659cf99.js'),'utf8');
    const begin='// for PulseSync: BEGIN explicit Overtone Link V1 adapter';
    const end='// for PulseSync: END explicit Overtone Link V1 adapter';
    assert(source.includes(begin),'native V1 Link adapter missing');
    const code=source.slice(source.indexOf(begin)+begin.length,source.indexOf(end));
    return vm.runInNewContext(code+'\ncreateOvertoneLinkNativeSource', {});
}
test('native adapter uses only local device selection, keeps server responses, and never mutates ownership optimistically', () => {
    const calls=[], listeners=new Map();
    const localState={playerState:{status:{value:'paused'}}};
    let allowed=true;
    const client={
        deviceConfig:{info:{device_id:'local'}}, isActive:false, isSpectator:false, isUpdateFullStateCompleted:true, linkSessionSpectator:false,
        stateController:{currentState:{active_device_id_optional:'browser'},getLocalPlaybackSnapshot(){return frame().player_state;}},
        connector:{
            state:{connectionState:{value:'CONNECTED'}},
            on(event,callback){listeners.set(event,callback);return ()=>listeners.delete(event);},
            updateActiveDevice(...args){calls.push(args);return 'mock-rid';},
        },
    };
    const source=nativeAdapter()(client,()=>allowed,()=>localState);
    const received=[];const off=source.subscribe(event=>received.push(event));
    assert.equal(received[0].online,true);
    assert.equal(source.canTakeOver(),true);
    assert.equal(source.requestLocal(),true);
    assert.equal(calls.length,1);
    assert.equal(calls[0][0].device_id_optional,'local');
    assert.equal(calls[0][2],true);
    assert.equal(client.stateController.currentState.active_device_id_optional,'browser');
    listeners.get('RECEIVE_MESSAGE')({rawData:frame({active:'local'})});
    assert.equal(received.at(-1).raw.active_device_id_optional,'local');
    listeners.get('MESSAGE_LOST')({update_active_device:{device_id_optional:'other'}});
    assert.equal(received.at(-1).type,'state');
    listeners.get('MESSAGE_LOST')({update_active_device:{device_id_optional:'local'}});
    assert.equal(received.at(-1).type,'request-lost');
    allowed=false;assert.equal(source.requestLocal(),false);
    allowed=true;localState.playerState.status.value='playing';assert.equal(source.requestLocal(),false);
    off();assert.equal(listeners.size,0);
});
test('both native V1 connectors preserve their default behavior and allow observing the requested active-device response', () => {
    const source=fs.readFileSync(path.resolve(__dirname,'../../src/app/_next/static/chunks/9622-e86dda9a709cf1fe.js'),'utf8');
    const matches=Array.from(source.matchAll(/updateActiveDevice\([^)]*\)\s*\{[\s\S]*?\n\s*\}/g));
    assert.equal(matches.length,2);
    for(const match of matches){
        const helper={I:()=>({request:{},rid:'r'})};
        const method=vm.runInNewContext('({'+match[0]+'})',{f:helper,l:helper}).updateActiveDevice;
        const statuses=[];const context={sendRequest(){},historyController:{onMessageSent(_id,options){statuses.push(options.ignoreResponse);}}};
        method.call(context,{device_id_optional:null});
        method.call(context,{device_id_optional:'local'},undefined,true);
        assert.deepEqual(statuses,[true,false]);
    }
});
test('status-only updates from the same active device reflect pause and position without losing track metadata', () => {
    const f=activeFixture();
    f.emit({player_state:{status:{paused:true,progress_ms:30000,duration_ms:120000,playback_speed:1,version:{device_id:'browser',timestamp_ms:2000}}}});
    const track=f.controller.getSnapshot().track;
    assert.equal(track.id,'t1');assert.equal(track.paused,true);assert.equal(track.progressMs,30000);
});
test('position advances only while playing and never exceeds the known track duration', () => {
    const { linkPosition }=require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkState.ts');
    const f=activeFixture();
    const track=f.controller.getSnapshot().track;
    assert.equal(linkPosition(track,2000),21000);
    assert.equal(linkPosition({...track,paused:true},2000),20000);
    assert.equal(linkPosition({...track,progressMs:115000},10000),120000);
    assert.equal(linkPosition(track,100000),119000);
});
test('a repeated server snapshot keeps its original progress anchor instead of jumping backwards', () => {
    const { linkPosition }=require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkState.ts');
    const f=activeFixture(); f.advance(40000); f.emit(frame());
    assert.equal(linkPosition(f.controller.getSnapshot().track,41000),60000);
});
test('a full state without optional active device clears the last owner', () => {
    const f=activeFixture(); const noOwner=frame(); delete noOwner.active_device_id_optional;
    f.emit(noOwner); assert.equal(f.controller.getSnapshot().activeDeviceId,null);
    assert.equal(f.controller.getSnapshot().track,null);
});
test('a UI observer exception does not break native state updates', () => {
    const f=activeFixture(); f.controller.subscribe(()=>{throw Error('fixture UI error');});
    assert.doesNotThrow(()=>f.emit(frame({track:'t2',stamp:2000})));
    assert.equal(f.controller.getSnapshot().track.id,'t2');
});
test('Link preference is false by default and a delayed initial settings read cannot undo a new user choice', async () => {
    const { bindOvertoneLinkSetting, OVERTONE_LINK_SETTING }=require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkState.ts');
    assert.equal(typeof bindOvertoneLinkSetting,'function');
    let listener,resolve; const values=[];
    const off=bindOvertoneLinkSetting({get:()=>new Promise(r=>resolve=r),onChange(cb){listener=cb;return()=>{listener=null;};}},value=>values.push(value));
    assert.deepEqual(values,[]);
    listener('unrelated',true); listener(OVERTONE_LINK_SETTING,true);resolve(false);await Promise.resolve();
    assert.deepEqual(values,[true]);off();assert.equal(listener,null);
    const disabled=[];const cleanup=bindOvertoneLinkSetting({get:async()=>undefined,onChange(){return()=>{};}},value=>disabled.push(value));await Promise.resolve();
    assert.deepEqual(disabled,[false]);cleanup();
});
test('native Link adapter replays an opt-in initial server observation without requesting or playing anything', () => {
    const listeners=new Map(),initial=frame(); let consumed=0,forgotten=0,commands=0;
    const client={deviceConfig:{info:{device_id:'local'}},isUpdateFullStateCompleted:true,isSpectator:false,isActive:false,
        stateController:{},connector:{state:{connectionState:{value:'CONNECTED'}},on(k,cb){listeners.set(k,cb);return()=>listeners.delete(k);},updateActiveDevice(){commands++;}},
        takeLinkInitialObservation(){consumed++;return initial;},forgetLinkInitialObservation(){forgotten++;}};
    const source=nativeAdapter()(client,()=>true,()=>({playerState:{status:{value:'paused'}}}));
    const events=[];const off=source.subscribe(event=>events.push(event));
    assert.equal(consumed,1);assert.equal(events[0].online,true);assert.equal(events[1].raw,initial);
    assert.equal(commands,0);off();source.forgetInitial();assert.equal(forgotten,1);
});
test('native initial snapshot projection keeps only the active track, device labels and state fields', () => {
    const source=fs.readFileSync(path.resolve(__dirname,'../../src/app/_next/static/chunks/9622-e86dda9a709cf1fe.js'),'utf8');
    const begin='// for PulseSync: BEGIN minimal initial Link observation';const end='// for PulseSync: END minimal initial Link observation';
    assert(source.includes(begin));const project=vm.runInNewContext(source.slice(source.indexOf(begin)+begin.length,source.indexOf(end))+'\nprojectLinkInitialObservation',{});
    const raw=frame();raw.privateFixture='never copy';raw.player_state.player_queue.playable_list.push({playable_id:'other',title:'OTHER'});
    raw.devices[0].privateFixture='never copy';raw.player_state.status.privateFixture='never copy';
    const result=project(raw);assert.equal(result.active_device_id_optional,'browser');
    assert.equal(result.player_state.player_queue.playable_list.length,1);
    assert.equal(result.player_state.player_queue.playable_list[0].playable_id,'t1');
    assert.doesNotMatch(JSON.stringify(result),/privateFixture|never copy|OTHER/);
});

function nativeLinkBufferFixture() {
    // Execute the shipped V1 receive path, not a hand-built Link source. The UI can mount after
    // both the initial (empty) reply and the browser's first playing update.
    const source=fs.readFileSync(path.resolve(__dirname,'../../src/app/_next/static/chunks/9622-e86dda9a709cf1fe.js'),'utf8');
    const start=source.indexOf('function projectLinkInitialObservation(raw)'),end=source.indexOf('class R {',start);
    assert.ok(start>=0&&end>start);
    const Native=vm.runInNewContext(source.slice(start,end)+'\nO',{window:{},Date});
    const client=Object.create(Native.prototype);
    Object.assign(client,{deviceConfig:{info:{device_id:'local'}}, variables:{}, stateController:{currentState:{active_device_id_optional:''}},
        linkObservationEnabled:true,linkInitialObservation:undefined,updateFullStateMessageRid:'join',
        shouldIgnoreMessage:()=>true});
    const packet=raw=>client.onMessageReceived({rawData:raw});
    return {client,packet};
}
test('joining an already playing browser replays the newest server frame, not the empty join reply', () => {
    const {client,packet}=nativeLinkBufferFixture();
    packet({...frame({active:null,devices:[device('local','WEB_DESKTOP'),device('phone','ANDROID',{is_offline:true})]}),rid:'join'});
    packet(frame());
    const observation=client.takeLinkInitialObservation();
    assert.equal(observation.active_device_id_optional,'browser');
    assert.equal(observation.player_state.player_queue.playable_list[0].playable_id,'t1');
    assert.deepEqual(Array.from(observation.devices,d=>d.info.device_id),['browser','local']);
});
test('reconnect discards the old owner, but still buffers the new session when Link remains enabled', () => {
    const {client,packet}=nativeLinkBufferFixture();packet({...frame(),rid:'join'});
    client.onDisconnected();
    assert.equal(client.takeLinkInitialObservation(),null);
    client.updateFullStateMessageRid='rejoin';
    packet({...frame({active:'phone',track:'t2',devices:[device('phone','ANDROID'),device('local','WEB_DESKTOP')]}),rid:'rejoin'});
    assert.equal(client.takeLinkInitialObservation()?.active_device_id_optional,'phone');
    client.forgetLinkInitialObservation(); packet(frame());
    assert.equal(client.takeLinkInitialObservation(),null,'do not buffer any server data while opted out');
});
test('a queue-only change waits for status and combines both without exposing the previous playback', () => {
    const f=activeFixture();
    const next=frame({track:'t2',stamp:2000});
    f.emit({player_state:{player_queue:next.player_state.player_queue}});
    assert.equal(f.controller.getSnapshot().canTakeOver,false);
    f.emit({player_state:{status:next.player_state.status}});
    assert.equal(f.controller.getSnapshot().track?.id,'t2');
    assert.equal(f.controller.getSnapshot().canTakeOver,true);
});
test('a quiet playing browser is still reachable mid-track but expires at the predicted end', () => {
    const f=activeFixture(); f.advance(45000);
    assert.equal(f.controller.getSnapshot().canTakeOver,true);
    const {linkPosition}=require('../../webModules/pulsesyncRuntime/src/features/overtoneLinkState.ts');
    assert.equal(linkPosition(f.controller.getSnapshot().track,46000),65000);
    f.advance(55001);
    assert.equal(f.controller.getSnapshot().stale,true);
    assert.equal(f.controller.requestLocal(),false);
});

test('the local player at the right track but wrong position cannot confirm a handoff', () => {
    const f=activeFixture();f.advance(6000);assert.equal(f.controller.requestLocal(),true);
    f.emit(frame({active:'local',stamp:7000}));f.setLocalReady(true);
    assert.equal(f.controller.getSnapshot().transfer,'confirming','20s is too early after the remote reached 26s');
    f.setPosition(26000);
    assert.equal(f.controller.getSnapshot().transfer,'complete');
});

test('one local cursor correction after ACK, never before, and success waits for measured position', () => {
    const f=activeFixture(),seeks=[];
    f.native.alignLocalPosition=(id,album,ms)=>seeks.push([id,album,ms]);
    f.advance(6000); f.controller.requestLocal(); f.setLocalReady(true);
    assert.deepEqual(seeks,[]);
    f.emit(frame({active:'local',stamp:7000}));f.controller.refresh();
    assert.deepEqual(seeks,[['t1','',26000]]);
    assert.equal(f.controller.getSnapshot().transfer,'confirming');
    f.setPosition(26000);
    assert.equal(f.controller.getSnapshot().transfer,'complete');
});

test('a late Link observer receives split browser updates before the UI mounts, never an old owner or cursor', () => {
    const {client,packet}=nativeLinkBufferFixture();
    packet({...frame(),rid:'join'});
    packet({devices:[device('local','WEB_DESKTOP'),device('browser')]});
    assert.equal(client.takeLinkInitialObservation()?.active_device_id_optional,'browser','device presence must not discard the track');
    packet({active_device_id_optional:'phone',devices:[device('local','WEB_DESKTOP'),device('phone','ANDROID')]});
    const old=client.takeLinkInitialObservation();
    assert.equal(old.active_device_id_optional,'phone');
    assert.equal(old.player_state.player_queue,undefined,'never pair a new owner with an old queue');
    const remote=frame({active:'phone',track:'t2',stamp:2000,progress:65000});
    packet({player_state:{player_queue:remote.player_state.player_queue}});
    assert.equal(client.takeLinkInitialObservation().player_state.status,undefined,'the previous owner’s cursor cannot apply');
    packet({player_state:{status:remote.player_state.status}});
    const fresh=client.takeLinkInitialObservation();
    assert.equal(fresh.player_state.player_queue.playable_list[0].playable_id,'t2');
    assert.equal(fresh.player_state.status.progress_ms,65000);
    packet({player_state:{status:frame({active:'phone',track:'t2',stamp:1500,progress:12000}).player_state.status}});
    assert.equal(client.takeLinkInitialObservation().player_state.status.progress_ms,65000,'ignore an older update from the same source');
    packet({active_device_id_optional:'browser'});
    packet({player_state:{status:frame({stamp:3000,progress:40000}).player_state.status}});
    packet({player_state:{player_queue:frame({stamp:3000}).player_state.player_queue}});
    assert.equal(client.takeLinkInitialObservation().player_state.status.progress_ms,40000,'status may also precede its queue');
});

for (const [sourceId, type] of [['phone','ANDROID'],['browser','WEB']]) {
    test(sourceId+' paused handoff remains available, preserves the exact cursor and never treats play as success', () => {
        const f=fixture();
        const devices=[device(sourceId,type),device('local','WEB_DESKTOP')];
        f.setEnabled(true);f.connected();
        f.emit(frame({active:sourceId,devices,paused:true,progress:36000,stamp:1000}));
        f.advance(65000);
        const remote=f.controller.getSnapshot();
        assert.equal(remote.stale,false);
        assert.equal(remote.canTakeOver,true);
        const targets=[];f.native.alignLocalPosition=(id,album,position)=>targets.push([id,position]);
        assert.equal(f.controller.requestLocal(),true);
        assert.deepEqual(f.lastRequest,{sourceId,trackId:'t1',albumId:'',paused:true});
        f.emit(frame({active:'local',devices,paused:true,progress:36000,stamp:66500}));
        f.setPosition(37000);f.setLocalReady(true,'t1',false);
        assert.equal(f.controller.getSnapshot().transfer,'confirming','playing must never confirm paused transfer');
        assert.deepEqual(targets,[]);
        f.setLocalReady(true,'t1',true);
        assert.deepEqual(targets,[['t1',36000]],'correct an early or late paused cursor once');
        f.setPosition(36000);
        assert.equal(f.controller.getSnapshot().transfer,'complete');
        assert.equal(f.controller.getSnapshot().track.paused,true);
        assert.equal(f.requests,1);
    });
}
test('local ownership uses measured local playback, not a stale song reported by the phone controller', () => {
    const f=activeFixture();
    f.emit(frame({active:'local',writer:'phone',track:'wrong-old-song',stamp:2000,progress:69000}));
    f.setLocalReady(true,'actual-song');f.setPosition(36000);
    const s=f.controller.getSnapshot();
    assert.equal(s.activeDeviceId,'local');
    assert.equal(s.localPlayback,'playing');
    assert.equal(s.track,null,'do not present the phone controller’s stale raw track as the local song');
    f.emit(frame({active:'local',writer:'phone',track:'actual-song',stamp:3000,progress:69000}));
    const synced=f.controller.getSnapshot();
    assert.equal(synced.track.id,'actual-song');
    assert.equal(synced.track.progressMs,36000,'local progress is the actual measured cursor');
});

test('native readback uses the selected paused entity cursor and rejects old playing media', () => {
    const client={deviceConfig:{info:{device_id:'local'}},isActive:true,isUpdateFullStateCompleted:true,isSpectator:false,linkSessionSpectator:false,
        stateController:{getLocalPlaybackSnapshot:()=>({playerState:frame({active:'local',paused:true}).player_state})},
        connector:{state:{connectionState:{value:'CONNECTED'}}}};
    const entity={data:{meta:{id:'t1',title:'Current'}}}, pair={entity,positionSec:36};
    const media={pulseSyncPlaybackEntity:{},pendingGaplessPlay:{}};
    const playback={queueState:{currentEntity:{value:pair}},currentMediaPlayer:{value:media},playerState:{status:{value:'paused'},progress:{value:{position:0,duration:120}}}};
    const calls=[];const source=nativeAdapter()(client,()=>true,()=>playback,seconds=>calls.push(seconds));
    assert.equal(source.readLocalState().positionMs,36000);
    source.alignLocalPosition('t1','',35000,true);
    assert.deepEqual(calls,[],'do not use gapless seek that could start playback on a paused transfer');
    media.pendingGaplessPlay=null;
    source.alignLocalPosition('t1','',35000,true);
    assert.deepEqual(calls,[35]);
    playback.playerState.status.value='playing';
    assert.equal(source.readLocalState(),null,'previous media cannot confirm the new track');
    media.pulseSyncPlaybackEntity=entity;
    media.currentAudioElement={value:{currentTime:42,readyState:2,seeking:false}};
    assert.equal(source.readLocalState().positionMs,42000);
    assert.equal(source.readLocalState().paused,false);
});
