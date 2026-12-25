const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { loadMainModule, Logger } = require('./main-module-fixture.js');

const appName = 'YandexMusic';
const storageKey = 'sessionStoragePath';
function fixture(t) {
    const tempRoot = path.resolve(os.tmpdir());
    const root = fs.mkdtempSync(path.join(tempRoot, 'overtone-session-test-'));
    t.after(() => {
        assert.equal(path.dirname(root), tempRoot);
        assert(path.basename(root).startsWith('overtone-session-test-'));
        fs.rmSync(root, { recursive: true, force: true });
    });
    const mkdir = (name) => {
        const dir = path.join(root, name);
        fs.mkdirSync(dir);
        return fs.realpathSync(dir);
    };
    const defaultPath = mkdir('default');
    const baseA = mkdir('drive-a');
    const baseB = mkdir('drive-b');
    const profileA = path.join(baseA, appName);
    const profileB = path.join(baseB, appName);
    const settings = { useCustomPathForSessionStorage: true, customPathForSessionStorage: baseA };
    const saved = new Map();
    const logger = [];
    let activePath = defaultPath;
    let failSave = false;
    let corruptCopy = false;
    const fakeFs = {
        ...fs,
        cpSync(source, destination, options) {
            fs.cpSync(source, destination, options);
            if (corruptCopy && path.basename(source) === 'Cache') {
                fs.writeFileSync(path.join(destination, 'bytes'), 'tampered');
            }
        },
    };
    const { initSessionStoragePath } = loadMainModule('src/main/lib/sessionStorage.js', {
        'node:fs': fakeFs,
        electron: {
            app: {
                getPath: (key) => (key === 'userData' ? defaultPath : activePath),
                setPath: (_key, value) => {
                    activePath = value;
                },
                getName: () => appName,
            },
        },
        './store.js': {
            get: (key) => saved.get(key),
            set: (key, value) => {
                if (failSave) throw new Error('simulated preference failure');
                saved.set(key, value);
            },
            getModSettings: () => ({ downloader: settings }),
        },
        '../types/store.js': { StoreKeys: { SESSION_STORAGE_PATH: storageKey } },
        '../packages/logger/Logger.js': {
            Logger: class extends Logger {
                warn(...args) {
                    logger.push(args[0]);
                }
            },
        },
    });
    const write = (target, directory, content = 'fixture') => {
        const dir = path.join(target, directory);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'bytes'), content);
    };
    const exists = (target, directory) => fs.existsSync(path.join(target, directory));
    const read = (target, directory) => fs.readFileSync(path.join(target, directory, 'bytes'), 'utf8');
    const start = () => {
        activePath = defaultPath;
        initSessionStoragePath();
    };
    return {
        defaultPath,
        baseA,
        baseB,
        profileA,
        profileB,
        saved,
        settings,
        logger,
        write,
        exists,
        read,
        start,
        get active() {
            return activePath;
        },
        failSave: () => {
            failSave = true;
        },
        corruptCopy: () => {
            corruptCopy = true;
        },
    };
}

test('removes only verified app cache after successful relocation, not profile settings or unrelated files', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache');
    f.write(f.defaultPath, 'IndexedDB', 'offline fixture');
    f.write(f.defaultPath, 'personal');
    fs.writeFileSync(path.join(f.defaultPath, 'config.json'), 'profile settings');
    f.start();
    assert.equal(f.active, f.profileA);
    assert.equal(f.read(f.profileA, 'Cache'), 'fixture');
    assert.equal(f.read(f.profileA, 'IndexedDB'), 'offline fixture');
    assert.equal(f.exists(f.defaultPath, 'Cache'), false);
    assert.equal(f.exists(f.defaultPath, 'IndexedDB'), false);
    assert.equal(f.read(f.defaultPath, 'personal'), 'fixture');
    assert.equal(fs.readFileSync(path.join(f.defaultPath, 'config.json'), 'utf8'), 'profile settings');
});

test('moving back leaves only one copy of the active cache and does not remove other data', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache');
    f.start();
    f.settings.useCustomPathForSessionStorage = false;
    f.start();
    assert.equal(f.active, f.defaultPath);
    assert.equal(f.read(f.defaultPath, 'Cache'), 'fixture');
    assert.equal(f.exists(f.profileA, 'Cache'), false);
    assert.equal(
        fs.readdirSync(f.defaultPath).some((name) => name.startsWith('.pulsesync-session-migration-')),
        false,
    );
});

test('on a storage preference failure, the source and distinct old destination survive', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache', 'current');
    f.write(f.profileA, 'Cache', 'old');
    f.saved.set(storageKey, f.defaultPath); // Explicit migration, not legacy adoption.
    f.failSave();
    f.start();
    assert.equal(f.active, f.defaultPath);
    assert.equal(f.read(f.defaultPath, 'Cache'), 'current');
    assert.equal(f.read(f.profileA, 'Cache'), 'old');
});

test('a mismatched copy is never activated or removed from the original profile', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache', 'original');
    f.corruptCopy();
    f.start();
    assert.equal(f.active, f.defaultPath);
    assert.equal(f.read(f.defaultPath, 'Cache'), 'original');
    assert.equal(f.exists(f.profileA, 'Cache'), false);
});

test('a distinct previous destination cache is preserved for recovery', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache', 'current');
    f.write(f.profileA, 'Cache', 'old');
    f.saved.set(storageKey, f.defaultPath);
    f.start();
    assert.equal(f.active, f.profileA);
    assert.equal(f.read(f.profileA, 'Cache'), 'current');
    const names = fs.readdirSync(f.profileA).filter((name) => name.startsWith('.pulsesync-session-migration-'));
    assert.equal(names.length, 1);
    assert.equal(f.read(path.join(f.profileA, names[0], 'previous'), 'Cache'), 'old');
});

test('an identical previous destination cache is not retained as another redundant backup', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache');
    f.write(f.profileA, 'Cache');
    f.saved.set(storageKey, f.defaultPath);
    f.start();
    assert.equal(f.active, f.profileA);
    assert.equal(f.exists(f.defaultPath, 'Cache'), false);
    assert.equal(
        fs.readdirSync(f.profileA).some((name) => name.startsWith('.pulsesync-session-migration-')),
        false,
    );
});

test('a cache containing a directory link is never recursively cleaned', (t) => {
    const f = fixture(t);
    f.write(f.defaultPath, 'Cache');
    f.write(f.baseB, 'keep');
    const target = path.join(f.baseB, 'keep');
    fs.symlinkSync(target, path.join(f.defaultPath, 'Cache', 'link'), process.platform === 'win32' ? 'junction' : 'dir');
    f.start();
    assert.equal(f.read(f.baseB, 'keep'), 'fixture');
    assert.equal(f.read(f.defaultPath, 'Cache'), 'fixture');
});

test('keeps the previous selection when its drive is unavailable, without recreating it', (t) => {
    const f = fixture(t);
    f.saved.set(storageKey, f.profileA);
    f.start();
    assert.equal(f.active, f.defaultPath);
    assert.equal(f.saved.get(storageKey), f.profileA);
    assert.equal(fs.existsSync(f.profileA), false);
});

test('accepts an explicitly chosen new drive while the previous storage is unavailable', (t) => {
    const f = fixture(t);
    f.saved.set(storageKey, f.profileA);
    f.settings.customPathForSessionStorage = f.baseB;
    f.write(f.defaultPath, 'Cache', 'fallback cache');
    f.start();
    assert.equal(f.active, f.profileB);
    assert.equal(f.saved.get(storageKey), f.profileB);
    assert.equal(f.read(f.profileB, 'Cache'), 'fallback cache');
    assert.equal(fs.existsSync(f.profileA), false);
});

test('adopts an existing new profile instead of replacing its cache when the old drive is missing', (t) => {
    const f = fixture(t);
    f.saved.set(storageKey, f.profileA);
    f.settings.customPathForSessionStorage = f.baseB;
    f.write(f.profileB, 'Cache', 'existing');
    f.write(f.defaultPath, 'Cache', 'fallback cache');
    f.start();
    assert.equal(f.active, f.profileB);
    assert.equal(f.read(f.profileB, 'Cache'), 'existing');
    assert.equal(f.read(f.defaultPath, 'Cache'), 'fallback cache');
});

test('allows returning to the default directory while the selected drive is unavailable', (t) => {
    const f = fixture(t);
    f.saved.set(storageKey, f.profileA);
    f.settings.useCustomPathForSessionStorage = false;
    f.start();
    assert.equal(f.active, f.defaultPath);
    assert.equal(f.saved.get(storageKey), f.defaultPath);
});
