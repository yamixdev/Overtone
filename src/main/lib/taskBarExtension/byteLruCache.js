'use strict';

class ByteLruCache {
    constructor(limit, maxBytes) {
        if (!Number.isInteger(limit) || limit <= 0 || !Number.isSafeInteger(maxBytes) || maxBytes <= 0) {
            throw new Error('Cache limits must be positive integers');
        }
        this.limit = limit;
        this.maxBytes = maxBytes;
        this.bytes = 0;
        this.map = new Map();
    }

    get size() {
        return this.map.size;
    }

    get(key) {
        const entry = this.map.get(key);
        if (!entry) return undefined;
        this.map.delete(key);
        this.map.set(key, entry);
        return entry.value;
    }

    set(key, value, bytes) {
        this.delete(key);
        if (bytes > this.maxBytes) return;
        this.map.set(key, { value, bytes });
        this.bytes += bytes;
        this.trim();
    }

    reweight(key, value, bytes) {
        const entry = this.map.get(key);
        if (!entry || entry.value !== value) return;
        if (bytes > this.maxBytes) {
            this.delete(key);
            return;
        }
        this.bytes += bytes - entry.bytes;
        entry.bytes = bytes;
        this.trim();
    }

    delete(key, value) {
        const entry = this.map.get(key);
        if (!entry || (arguments.length > 1 && entry.value !== value)) return false;
        this.bytes -= entry.bytes;
        return this.map.delete(key);
    }

    trim() {
        while (this.map.size > this.limit || this.bytes > this.maxBytes) {
            this.delete(this.map.keys().next().value);
        }
    }

    clear() {
        this.map.clear();
        this.bytes = 0;
    }
}

module.exports = ByteLruCache;
