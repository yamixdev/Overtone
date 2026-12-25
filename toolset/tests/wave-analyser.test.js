const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

function fixture() {
    const layouts = path.resolve(__dirname, '../../src/app/_next/static/chunks/app/(product)');
    const source = fs.readdirSync(layouts).filter(file => /^layout-.*\.js$/.test(file))
        .map(file => fs.readFileSync(path.join(layouts, file), 'utf8'))
        .find(text => text.includes('expose the current wave analyser to addons'));
    assert(source);
    const begin = '// for PulseSync WebHost: BEGIN expose the current wave analyser to addons';
    const end = '// for PulseSync WebHost: END expose the current wave analyser to addons';
    const code = source.slice(source.indexOf(begin) + begin.length, source.indexOf(end));
    const make = () => {
        const connections = [];
        const node = {
            fftSize: 8, frequencyBinCount: 4, context: { sampleRate: 48000 },
            connect(target) { connections.push(target); },
            getFloatTimeDomainData(buffer) { buffer.forEach((_value, index) => { buffer[index] = index; }); },
        };
        let creations = 0;
        const graph = {
            audioElement: {},
            analyserNode: node,
            r128GainNode: { connect() { throw new Error('must not use post-R128 signal'); } },
            context: { createAnalyser() { creations++; return { getFloatTimeDomainData(buffer) { buffer.forEach((_value, index) => { buffer[index] = index; }); } }; } },
        };
        return { graph, node, connections, get creations() { return creations; } };
    };
    const first = make(), second = make();
    let provider;
    const owner = { graphs: [first.graph, second.graph] };
    const install = vm.runInNewContext('(function(e) {' + code + '})', {
        window: { pulseSyncWebHost: { registerWaveAnalyser(value) { provider = value; } } },
        Float32Array, Uint8Array,
    });
    install.call(owner, { value: first.graph.audioElement });
    return { provider, owner, first, second };
}
test('default and smaller time-domain windows return the latest samples without changing Wave', () => {
    const { provider, first } = fixture();
    assert.deepEqual(Array.from(provider.getFloatTimeDomainData()), [0,1,2,3,4,5,6,7]);
    assert.deepEqual(Array.from(provider.getFloatTimeDomainData(3)), [5,6,7]);
    assert.equal(provider.getFloatTimeDomainData(0).length, 0);
    assert.equal(first.node.fftSize, 8);
    assert.equal(first.creations, 0);
});
test('long addon analyser windows are bounded, reused per graph and read pre-R128', () => {
    const { provider, owner, first, second } = fixture();
    assert.deepEqual(Array.from(provider.getFloatTimeDomainData(3)), [5,6,7]);
    const samples = provider.getFloatTimeDomainData(10);
    assert.deepEqual(Array.from(samples), Array.from({length:10}, (_, i) => 32758+i));
    samples[0] = -1;
    assert.equal(provider.getFloatTimeDomainData(10)[0], 32758);
    assert.equal(first.creations, 1);
    assert.equal(first.connections.length, 1);
    assert.equal(first.node.fftSize, 8);
    owner.currentGraph = second.graph;
    assert.equal(provider.getFloatTimeDomainData(12).length, 12);
    assert.equal(second.creations, 1);
    assert.equal(first.creations, 1);
    for (const invalid of [-1, 0.5, 32769, '12', NaN]) assert.throws(() => provider.getFloatTimeDomainData(invalid), /window size/);
});
