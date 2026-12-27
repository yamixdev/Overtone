'use strict';

const readMetric = async (read) => {
    try {
        return (await read()) ?? null;
    } catch {
        return null;
    }
};

// Electron process counters are KiB; Node memoryUsage counters are bytes.
// arrayBuffers is included in external, not an additional amount of memory.
const getProcessMemorySnapshot = async () => {
    const [processMemoryKiB, v8HeapKiB, blinkKiB] = await Promise.all([
        readMetric(() => process.getProcessMemoryInfo?.()),
        readMetric(() => process.getHeapStatistics?.()),
        readMetric(() => process.getBlinkMemoryInfo?.()),
    ]);
    return {
        pid: process.pid,
        sampledAt: Date.now(),
        electronVersion: process.versions.electron ?? null,
        chromiumVersion: process.versions.chrome ?? null,
        nodeVersion: process.versions.node,
        nodeMemoryBytes: process.memoryUsage(),
        processMemoryKiB,
        v8HeapKiB,
        blinkKiB,
    };
};

module.exports = { readMetric, getProcessMemorySnapshot };
