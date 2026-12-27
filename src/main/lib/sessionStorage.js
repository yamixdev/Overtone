'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { app } = require('electron');
const store = require('./store.js');
const { StoreKeys } = require('../types/store.js');
const { Logger } = require('../packages/logger/Logger.js');

const logger = new Logger('SessionStorage');
const RUNTIME_FILES = new Set(['SingletonCookie', 'SingletonSocket', 'SingletonLock', 'DevToolsActivePort', 'lockfile']);
const MIGRATION_PREFIX = '.pulsesync-session-migration-';
const CACHE_DIRECTORIES = new Set([
    'Cache',
    'Code Cache',
    'GPUCache',
    'Media Cache',
    'DawnGraphiteCache',
    'DawnWebGPUCache',
    'GrShaderCache',
    'ShaderCache',
    'CacheStorage',
    'Service Worker',
    'IndexedDB',
    'File System',
    'blob_storage',
]);

// sessionData defaults to userData. Only move Chromium state in either direction,
// including when an older external profile still contains copies of app settings.
const SESSION_ENTRIES = new Set([
    ...CACHE_DIRECTORIES,
    'Local State',
    'Preferences',
    'Secure Preferences',
    'Network',
    'Cookies',
    'Cookies-journal',
    'Network Persistent State',
    'TransportSecurity',
    'Local Storage',
    'Session Storage',
    'SharedStorage',
    'SharedStorage-wal',
    'SharedStorage-shm',
    'Storage',
    'WebStorage',
    'databases',
    'Partitions',
    'QuotaManager',
    'QuotaManager-journal',
    'DIPS',
    'DIPS-wal',
    'DIPS-shm',
    'Trust Tokens',
    'Trust Tokens-journal',
    'PersistentOriginTrials',
    'VideoDecodeStats',
    'MediaDeviceSalts',
    'MediaDeviceSalts-journal',
]);

function getSessionEntries(directory) {
    return fs.readdirSync(directory).filter((name) => SESSION_ENTRIES.has(name));
}

function getStoragePath(directory) {
    if (typeof directory !== 'string' || !directory.trim() || !path.isAbsolute(directory)) {
        throw new Error('Session storage path must be a non-empty absolute path');
    }
    if (!fs.statSync(directory).isDirectory()) {
        throw new Error(`Session storage path is not a directory: ${directory}`);
    }
    fs.accessSync(directory, fs.constants.R_OK | fs.constants.W_OK);
    return fs.realpathSync(directory);
}

function isNestedPath(parent, child) {
    const relative = path.relative(parent, child);
    return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

// Compare regular files in bounded chunks; never follow links or remove a cache tree we cannot verify.
function sameRegularTree(first, second) {
    const a = fs.lstatSync(first);
    const b = fs.lstatSync(second);
    if (a.isSymbolicLink() || b.isSymbolicLink()) return null;

    if (a.isDirectory() && b.isDirectory()) {
        const namesA = fs.readdirSync(first).sort();
        const namesB = fs.readdirSync(second).sort();
        if (namesA.some((name) => RUNTIME_FILES.has(name)) || namesB.some((name) => RUNTIME_FILES.has(name))) return null;
        if (namesA.length !== namesB.length || namesA.some((name, index) => name !== namesB[index])) return false;
        let result = true;
        for (const name of namesA) {
            const match = sameRegularTree(path.join(first, name), path.join(second, name));
            if (match === false) return false;
            if (match === null) result = null;
        }
        return result;
    }

    if (!a.isFile() || !b.isFile()) return null;
    if (a.size !== b.size) return false;
    const bufferA = Buffer.allocUnsafe(Math.min(a.size, 1024 * 1024));
    const bufferB = Buffer.allocUnsafe(bufferA.length);
    const fdA = fs.openSync(first, 'r');
    try {
        const fdB = fs.openSync(second, 'r');
        try {
            let position = 0;
            while (position < a.size) {
                const length = Math.min(bufferA.length, a.size - position);
                if (fs.readSync(fdA, bufferA, 0, length, position) !== length || fs.readSync(fdB, bufferB, 0, length, position) !== length) return false;
                if (!bufferA.subarray(0, length).equals(bufferB.subarray(0, length))) return false;
                position += length;
            }
            return fs.fstatSync(fdA).mtimeMs === a.mtimeMs && fs.fstatSync(fdB).mtimeMs === b.mtimeMs;
        } finally {
            fs.closeSync(fdB);
        }
    } finally {
        fs.closeSync(fdA);
    }
}

function removeVerifiedCaches(source, destination) {
    for (const name of CACHE_DIRECTORIES) {
        const previous = path.join(source, name);
        const installed = path.join(destination, name);
        try {
            if (!fs.existsSync(previous) || !fs.existsSync(installed)) continue;
            if (!fs.lstatSync(previous).isDirectory() || !fs.lstatSync(installed).isDirectory()) continue;
            if (path.relative(previous, fs.realpathSync(previous)) !== '' || path.relative(installed, fs.realpathSync(installed)) !== '') continue;
            if (sameRegularTree(previous, installed) !== true) continue;

            // Both paths are children of the known session storage roots and have identical, regular contents.
            fs.rmSync(previous, { recursive: true, force: true });
            logger.info('Removed verified duplicate cache', previous);
        } catch (error) {
            logger.warn('Could not remove duplicate cache; leaving recovery data', previous, error);
        }
    }
}

function activateStorage(directory) {
    const previousPath = app.getPath('sessionData');
    app.setPath('sessionData', directory);
    try {
        if (store.get(StoreKeys.SESSION_STORAGE_PATH) !== directory) {
            store.set(StoreKeys.SESSION_STORAGE_PATH, directory);
        }
    } catch (error) {
        app.setPath('sessionData', previousPath);
        throw error;
    }
}

function migrateStorage(source, destination) {
    const workingDirectory = fs.mkdtempSync(path.join(destination, MIGRATION_PREFIX));
    const stagedDirectory = path.join(workingDirectory, 'new');
    const backupDirectory = path.join(workingDirectory, 'previous');
    const backedUp = [];
    const installed = [];
    let keepWorkingDirectory = false;
    let committed = false;

    try {
        fs.mkdirSync(stagedDirectory);
        fs.mkdirSync(backupDirectory);
        logger.info('Copying session storage', { source, destination });
        for (const name of getSessionEntries(source)) {
            fs.cpSync(path.join(source, name), path.join(stagedDirectory, name), {
                recursive: true,
                preserveTimestamps: true,
                verbatimSymlinks: true,
                filter: (file) => {
                    if (RUNTIME_FILES.has(path.basename(file))) return false;
                    const stat = fs.lstatSync(file);
                    return stat.isFile() || stat.isDirectory() || stat.isSymbolicLink();
                },
            });
            if (CACHE_DIRECTORIES.has(name) && sameRegularTree(path.join(source, name), path.join(stagedDirectory, name)) === false) {
                throw new Error(`Session cache copy failed verification: ${name}`);
            }
        }

        for (const name of getSessionEntries(destination)) {
            fs.renameSync(path.join(destination, name), path.join(backupDirectory, name));
            backedUp.push(name);
        }
        for (const name of fs.readdirSync(stagedDirectory)) {
            fs.renameSync(path.join(stagedDirectory, name), path.join(destination, name));
            installed.push(name);
        }
        activateStorage(destination);
        committed = true;
    } catch (error) {
        try {
            for (const name of installed.reverse()) {
                fs.renameSync(path.join(destination, name), path.join(stagedDirectory, name));
            }
            for (const name of backedUp.reverse()) {
                fs.renameSync(path.join(backupDirectory, name), path.join(destination, name));
            }
        } catch (rollbackError) {
            keepWorkingDirectory = true;
            logger.error('Could not restore destination after failed migration; recovery files retained', workingDirectory, rollbackError);
        }
        throw error;
    } finally {
        if (committed) {
            // Cleanup cannot undo a profile that has already been activated. Keep differing or unverifiable data for recovery.
            removeVerifiedCaches(source, destination);
            removeVerifiedCaches(backupDirectory, destination);
            try {
                keepWorkingDirectory = fs.readdirSync(backupDirectory).length > 0;
            } catch (error) {
                keepWorkingDirectory = true;
                logger.warn('Could not inspect migration backup', backupDirectory, error);
            }
            logger.info('Session storage migration completed', { source, destination, backup: keepWorkingDirectory ? backupDirectory : null });
        }
        if (!keepWorkingDirectory) {
            try {
                fs.rmSync(workingDirectory, { recursive: true, force: true });
            } catch (error) {
                logger.warn('Could not remove session storage migration files', workingDirectory, error);
            }
        }
    }
}

function initSessionStoragePath() {
    const defaultPath = app.getPath('sessionData');
    let activePath = defaultPath;

    try {
        const savedPath = store.get(StoreKeys.SESSION_STORAGE_PATH);
        const hasSavedPath = typeof savedPath === 'string' && savedPath.length > 0;
        let savedPathUnavailable = false;
        if (hasSavedPath) {
            try {
                const savedStoragePath = getStoragePath(savedPath);
                app.setPath('sessionData', savedStoragePath);
                activePath = savedStoragePath;
            } catch (error) {
                logger.warn('Previous session storage is unavailable; using the default profile unless a new location was selected', savedPath, error);
                savedPathUnavailable = true;
            }
        }

        const defaultStoragePath = getStoragePath(app.getPath('userData'));
        activePath = getStoragePath(activePath);
        const settings = store.getModSettings()?.downloader;
        let destination = defaultStoragePath;

        if (settings?.useCustomPathForSessionStorage) {
            // Require the selected directory to exist so a missing mount is not recreated on the system disk.
            const basePath = getStoragePath(settings.customPathForSessionStorage);
            const requestedPath = path.join(basePath, app.getName());
            if (savedPathUnavailable && path.relative(savedPath, requestedPath) === '') return;
            if (!fs.existsSync(requestedPath)) {
                if (isNestedPath(activePath, requestedPath) || isNestedPath(requestedPath, activePath)) {
                    throw new Error('Session storage directories must not contain each other');
                }
                fs.mkdirSync(requestedPath);
            }
            destination = getStoragePath(requestedPath);
        }

        if (path.relative(activePath, destination) === '') {
            activateStorage(activePath);
            return;
        }
        if (isNestedPath(activePath, destination) || isNestedPath(destination, activePath)) {
            throw new Error('Session storage directories must not contain each other');
        }

        // Older versions did not remember the active path. Adopt their existing external profile without overwriting it.
        if ((!hasSavedPath || savedPathUnavailable) && destination !== defaultStoragePath && getSessionEntries(destination).length > 0) {
            activateStorage(destination);
            logger.info('Using existing custom session storage', destination);
            return;
        }

        migrateStorage(activePath, destination);
    } catch (error) {
        logger.error('Could not change session storage; continuing with the previous profile', { activePath }, error);
        app.setPath('sessionData', activePath);
    }
}

exports.initSessionStoragePath = initSessionStoragePath;
