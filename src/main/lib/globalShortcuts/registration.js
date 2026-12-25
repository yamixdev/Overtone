'use strict';

const { PlayerActions } = require('../../types/playerActions.js');

const volumeActions = new Set([PlayerActions.SET_VOLUME, PlayerActions.INCREASE_VOLUME, PlayerActions.DECREASE_VOLUME]);

function parseCommand(command) {
    const [name, raw, ...extra] = command.split('|');
    if (!Object.hasOwn(PlayerActions, name) || extra.length) return null;
    const action = PlayerActions[name];
    if (action !== PlayerActions.SET_PROGRESS && !volumeActions.has(action)) return raw === undefined ? { action } : null;
    const value = Number(raw);
    if (!raw?.trim() || !Number.isFinite(value)) return null;
    if (action === PlayerActions.SET_PROGRESS) return value < 0 ? null : { action, value };
    return { action, value: Math.min(Math.max(value, 0), 100) / 100 };
}

function acceleratorKey(value, platform) {
    const aliases = {
        ctrl: 'control',
        cmd: 'command',
        option: 'alt',
        cmdorctrl: platform === 'darwin' ? 'command' : 'control',
        commandorcontrol: platform === 'darwin' ? 'command' : 'control',
        return: 'enter',
        esc: 'escape',
    };
    return value.split('+').map((part) => {
        const name = part.trim().toLowerCase();
        return aliases[name] ?? name;
    }).sort().join('+');
}

function createShortcutRegistry({ globalShortcut, isAccelerator, sendAction, logger, platform = process.platform }) {
    const active = new Map();

    function disable() {
        for (const entry of active.values()) globalShortcut.unregister(entry.accelerator);
        active.clear();
    }

    function apply(settings, { recording = false, strict = false } = {}) {
        const errors = [];
        const reject = (message) => {
            errors.push(message);
            logger.warn('(GlobalShortcuts)', message);
        };
        if (strict && (!settings || typeof settings !== 'object' || Array.isArray(settings) || typeof settings.enable !== 'boolean')) {
            reject('Некорректная конфигурация глобальных сочетаний.');
            return { error: errors[0] };
        }
        if (recording && strict && settings?.enable) {
            reject('Сначала завершите запись сочетания клавиш.');
            return { error: errors[0] };
        }
        if (!settings?.enable || recording) {
            disable();
            return {};
        }

        const desired = new Map();
        for (const [commands, accelerator] of Object.entries(settings)) {
            if (commands === 'enable') continue;
            if (typeof accelerator !== 'string' || !isAccelerator(accelerator)) {
                reject(`Недопустимое сочетание клавиш «${accelerator}».`);
                continue;
            }
            const key = acceleratorKey(accelerator, platform);
            if (desired.has(key)) {
                reject(`Сочетание «${accelerator}» назначено нескольким действиям.`);
                continue;
            }
            const actions = commands.trim().split(/\s+/).map(parseCommand);
            if (actions.includes(null)) {
                reject(`Некорректная команда «${commands}».`);
                continue;
            }
            desired.set(key, { accelerator, actions });
        }
        if (strict && errors.length) return { error: errors[0] };

        // Keep existing system registrations until all new shortcuts are accepted.
        // This avoids releasing a working binding during unrelated edits.
        const newEntries = new Map();
        for (const [key, entry] of desired) {
            if (active.has(key)) continue;
            try {
                const ok = globalShortcut.register(entry.accelerator, () => {
                    const registered = active.get(key);
                    if (!registered) return;
                    for (const { action, value } of registered.actions) sendAction(action, value);
                });
                if (!ok) {
                    reject(`Сочетание «${entry.accelerator}» занято или недоступно в системе.`);
                    continue;
                }
                newEntries.set(key, entry);
            } catch (error) {
                reject(`Не удалось зарегистрировать «${entry.accelerator}». ${error.message}`);
            }
        }
        if (strict && errors.length) {
            for (const entry of newEntries.values()) globalShortcut.unregister(entry.accelerator);
            return { error: errors[0] };
        }

        for (const [key, entry] of active) {
            const next = desired.get(key);
            if (next) entry.actions = next.actions;
            else {
                globalShortcut.unregister(entry.accelerator);
                active.delete(key);
            }
        }
        for (const [key, entry] of newEntries) active.set(key, entry);
        return errors.length ? { error: errors[0] } : {};
    }

    return { apply, disable };
}

module.exports = { createShortcutRegistry };
