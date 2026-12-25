const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createPendingResourceReads } = require('../../webModules/pulsesyncRuntime/src/features/pendingResourceReads.ts');
const { createSubscriptionTracker } = require('../../webModules/pulsesyncWebHost/src/isolated/subscriptionTracker.ts');

function deferred() {
    let resolve, reject;
    const promise = new Promise((a,b) => { resolve=a; reject=b; });
    return {promise,resolve,reject};
}
test('identical resource reads share only the pending work within the same addon lifetime', async () => {
    const cache = createPendingResourceReads(), one = new AbortController(), two = new AbortController();
    const d = deferred(); let calls = 0;
    const load = () => { calls++; return d.promise; };
    const a = cache.run(one.signal,'tracks:fixture',load);
    const b = cache.run(one.signal,'tracks:fixture',load);
    const c = cache.run(two.signal,'tracks:fixture',load);
    await Promise.resolve();
    assert.equal(calls,2);
    d.resolve({fixture:true});
    await Promise.all([a,b,c]);
    await cache.run(one.signal,'tracks:fixture',async()=>{calls++;return {}});
    assert.equal(calls,3);
});
test('resolver changes invalidate previous pending reads without deleting the new entry', async () => {
    const cache = createPendingResourceReads(), lifetime = new AbortController();
    const old = deferred(), fresh = deferred();
    const a = cache.run(lifetime.signal,'key',()=>old.promise);
    cache.reset();
    const b = cache.run(lifetime.signal,'key',()=>fresh.promise);
    old.resolve(1);
    assert.equal(await a,1);
    const c = cache.run(lifetime.signal,'key',()=>{throw Error('must reuse fresh pending read');});
    fresh.resolve(2);
    assert.deepEqual(await Promise.all([b,c]),[2,2]);
});
test('aborted lifetimes cannot initiate new resource reads and failures are not cached', async () => {
    const cache = createPendingResourceReads(), dead = new AbortController(), fresh = new AbortController();
    dead.abort();
    assert.throws(()=>cache.run(dead.signal,'key',()=>{throw Error('must not run');}), /aborted/i);
    await assert.rejects(cache.run(fresh.signal,'key',async()=>{throw Error('offline');}), /offline/);
    assert.equal(await cache.run(fresh.signal,'key',async()=>42),42);
});
test('subscription tracker reference counts duplicate listeners and only emits first/last transitions', () => {
    const tracker = createSubscriptionTracker(3), lifetime = new AbortController(), listeners = new Set(), transitions = [];
    const listener = ()=>{};
    const subscribe = () => tracker.subscribe(listeners,listener,lifetime.signal,()=>transitions.push('first'),()=>transitions.push('last'));
    const a=subscribe(), b=subscribe();
    assert.equal(listeners.size,1);
    assert.deepEqual(transitions,['first']);
    a(); a();
    assert.equal(listeners.size,1);
    b();
    assert.equal(listeners.size,0);
    assert.deepEqual(transitions,['first','last']);
});
test('addon abort releases every subscription and a bounded tracker cannot be exhausted by duplicate listeners', () => {
    const tracker = createSubscriptionTracker(2), lifetime = new AbortController(), first = new Set(), second = new Set(), events = [];
    const a=()=>{}, b=()=>{};
    const off=tracker.subscribe(first,a,lifetime.signal,()=>events.push('first+'),()=>events.push('first-'));
    tracker.subscribe(second,b,lifetime.signal,()=>events.push('second+'),()=>events.push('second-'));
    assert.throws(()=>tracker.subscribe(first,a,lifetime.signal,()=>{},()=>{}), /Too many/);
    lifetime.abort();
    off();
    assert.equal(first.size+second.size,0);
    assert.deepEqual(events,['first+','second+','first-','second-']);
    const fresh=new AbortController();
    tracker.subscribe(first,a,fresh.signal,()=>events.push('fresh+'),()=>events.push('fresh-'));
    assert.equal(first.size,1);
    fresh.abort();
    assert.equal(first.size,0);
});

test('pending resource callers are bounded even when they request the same key', async () => {
    const cache = createPendingResourceReads(2), scope = new AbortController(), d = deferred();
    const a=cache.run(scope.signal,'same',()=>d.promise), b=cache.run(scope.signal,'same',()=>d.promise);
    assert.throws(()=>cache.run(scope.signal,'same',()=>d.promise), /Too many/);
    d.resolve(7);
    assert.deepEqual(await Promise.all([a,b]),[7,7]);
    assert.equal(await cache.run(scope.signal,'same',async()=>8),8);
});
