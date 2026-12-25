const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const layout = fs.readFileSync(path.resolve(__dirname, '../../src/app/_next/static/chunks/app/(product)/layout-96e01d0e5659cf99.js'), 'utf8');
const parser = fs.readFileSync(path.resolve(__dirname, '../../src/app/_next/static/chunks/9622-e86dda9a709cf1fe.js'), 'utf8');
const {reconcilePulseSyncLinkConnection: reconcile, createOvertoneLinkNativeSource: createSource} = vm.runInNewContext(
    layout.slice(layout.indexOf("const pulseSyncLinkKey"), layout.indexOf('// for PulseSync: END explicit Overtone Link V1 adapter')) + '\n({reconcilePulseSyncLinkConnection, createOvertoneLinkNativeSource})', {});
function fixture() {
    let modeChanges=0, disconnects=0, reconnects=0, statusListener;
    const socket=new EventTarget(); socket.readyState=1;
    const status={value:'playing',onChange(fn){statusListener=fn;return()=>{statusListener=null}}};
    const client={variables:{isShadow:true,connectionType:'SPECTATOR'},linkSessionSpectator:true,connector:{socket,state:{connectionState:{value:'CONNECTED'}},disconnect(){disconnects++;this.state.connectionState.value='DISCONNECTED';socket.readyState=2;}},updateVariables(desired){modeChanges++;Object.assign(this.variables,desired)},linkReconnect(){reconnects++}};
    return {client,status,socket,setStatus(value){status.value=value;statusListener?.();},close(){socket.readyState=3;socket.dispatchEvent(new Event('close'));},counts(){return [modeChanges,disconnects,reconnects]},hasListener(){return !!statusListener}};
}
test('Link-only mode waits until local playback stops and old socket has actually closed', ()=>{
    const f=fixture(),off=reconcile(f.client,{isShadow:false,connectionType:'STANDARD'},f.status,()=>true);
    assert.deepEqual(f.counts(),[0,0,0]); f.setStatus('paused');assert.deepEqual(f.counts(),[1,1,0]); assert.equal(f.client.linkModeSwitching,true);
    f.close();assert.deepEqual(f.counts(),[1,1,1]); assert.equal(f.client.linkModeSwitching,false);off();assert.equal(f.hasListener(),false);
});
test('rapid toggle changes desired mode before reconnect and never opens two sessions', ()=>{
    const f=fixture();f.setStatus('paused');const off=reconcile(f.client,{isShadow:false,connectionType:'STANDARD'},f.status,()=>true);off();const last=reconcile(f.client,{isShadow:true,connectionType:'SPECTATOR'},f.status,()=>true);
    assert.deepEqual(f.counts(),[1,1,0]);f.close();assert.deepEqual(f.counts(),[2,1,1]);assert.equal(f.client.variables.isShadow,true);last();
});
test('before native handshake, queued Link does not advertise transport as ready', ()=>{
    const client={deviceConfig:{info:{device_id:'local'}}, connector:{state:{connectionState:{value:'CONNECTED'}}}, isUpdateFullStateCompleted:true,isSpectator:false,linkSessionSpectator:true};
    const source=createSource(client,()=>true,()=>({playerState:{status:{value:'paused'}}}));assert.equal(source.canTakeOver(),false);assert.equal(source.getHandoffBlockReason(),'connecting');
    client.linkSessionSpectator=false; assert.equal(source.canTakeOver(),true);
});
function native() {
    const start=parser.indexOf('function projectLinkInitialObservation(raw)'),end=parser.indexOf('class R {',start);
    const Native=vm.runInNewContext(parser.slice(start,end)+'\nO',{window:{},Date,d:{h2:structuredClone,Hz:1,fD:(device_id,timestamp_ms=Date.now())=>({device_id,timestamp_ms})}});
    const client=Object.create(Native.prototype);Object.assign(client,{deviceConfig:{info:{device_id:'local'}},variables:{},stateController:{currentState:{active_device_id_optional:'phone'}},linkSessionSpectator:false,linkObservationEnabled:true,isUpdateFullStateCompleted:true});
    const frame={active_device_id_optional:'phone',devices:[{info:{device_id:'phone'},capabilities:{can_be_player:true}}],player_state:{player_queue:{current_playable_index:0,playable_list:[{playable_id:'song',album_id_optional:'album'}]},status:{paused:true,progress_ms:3000}}};
    client.linkInitialObservation={raw:frame,receivedAt:Date.now()-3*3600000};
    return {client,frame,expected:{sourceId:'phone',trackId:'song',albumId:'album',paused:true}};
}
test('paused remote owner remains available until disconnected; explicit ACK checks matching track and owner', ()=>{
    const {client,frame,expected}=native();assert.ok(client.takeLinkInitialObservation());assert.equal(client.expectLinkHandoff(expected),true);
    assert.equal(client.acceptsLinkHandoff({...frame,active_device_id_optional:'other'}),false);assert.equal(client.expectLinkHandoff(expected),true);
    assert.equal(client.acceptsLinkHandoff({...frame,active_device_id_optional:'local'}),true);assert.equal(client.acceptsLinkHandoff({...frame,active_device_id_optional:'local'}),false);
    client.onDisconnected();assert.equal(client.takeLinkInitialObservation(),null);assert.equal(client.linkSessionSpectator,null);
});
test('enabling Link on an existing STANDARD session refreshes exactly once without interrupting playback', ()=>{
    const f=fixture();f.client.variables={connectionType:'STANDARD',isShadow:false};f.client.linkSessionSpectator=false;f.client.isUpdateFullStateCompleted=true;
    const off=reconcile(f.client,{isShadow:false,connectionType:'STANDARD'},f.status,()=>true,true);
    assert.deepEqual(f.counts(),[0,0,0]);f.setStatus('paused');assert.deepEqual(f.counts(),[0,1,0]);f.close();assert.deepEqual(f.counts(),[0,1,1]);
    f.client.connector.state.connectionState.value='CONNECTED';f.client.isUpdateFullStateCompleted=false;f.setStatus('paused');assert.deepEqual(f.counts(),[0,1,1]);off();
});

for (const paused of [true,false]) {
    test('actual native receive path accepts only explicit matched '+(paused?'paused':'playing')+' owner handoff across device versions', () => {
        const {client,frame,expected}=native();
        frame.devices.push({info:{device_id:'local'},capabilities:{can_be_player:true}});
        frame.player_state.status.paused=paused;
        expected.paused=paused;
        client.linkInitialObservation.receivedAt=Date.now();
        client.deviceConfig.defaultVolume=1;
        client.stateController.currentState=structuredClone(frame);
        client.updateFullStateMessageRid='join';
        const changes=[];
        client.stateController.updateState=state=>changes.push(state);
        assert.equal(client.expectLinkHandoff(expected),true);
        client.onMessageReceived({rawData:{...frame,active_device_id_optional:'local',rid:'separate-server-response'}});
        assert.equal(changes.length,1);
        assert.equal(changes[0].skipVersionCompare,true);
        assert.equal(changes[0].newState.player_state.status.paused,paused);
        assert.equal(changes[0].newState.player_state.status.progress_ms,3000);
        assert.equal(client.pendingLinkHandoff,null);
        assert.equal(client.expectLinkHandoff(expected),false,'the observation no longer names the requested remote source');
        // Without an explicit request a later server event is processed normally, not forced through version comparison.
        client.onMessageReceived({rawData:{...frame,active_device_id_optional:'local',rid:'other'}});
        assert.notEqual(changes[1].skipVersionCompare,true);
    });
}

test('packets arriving on the retiring mode cannot apply playback or revive the Link observation', () => {
    const {client,frame}=native();
    const seen=client.linkInitialObservation;
    client.linkModeSwitching=true;
    let updates=0,commands=0,listener;
    client.stateController.updateState=()=>updates++;
    client.connector={
        state:{connectionState:{value:'CONNECTED'}},
        on(event,cb){if(event==='RECEIVE_MESSAGE')listener=cb;return()=>{};},
        updatePlayerState(){commands++;},
    };
    client.onMessageReceived({rawData:{...frame,active_device_id_optional:'local'}});
    client.onStateChanged({diff:{player_state:{}},state:frame});
    assert.equal(updates,0);assert.equal(commands,0);
    assert.equal(client.linkInitialObservation,seen);
    const events=[];
    const off=createSource(client,()=>true,()=>({playerState:{status:{value:'paused'}}})).subscribe(event=>events.push(event));
    assert.equal(events.length,1);assert.equal(events[0].online,false);
    listener({rawData:frame});assert.equal(events.length,1);off();
});
