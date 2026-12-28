const electron = require('electron');
const path = require('path');
const fs = require('fs');
const store_js_1 = require('../store.js');
const pulsesyncDevConfig_js_1 = require('../pulsesyncDevConfig.js');
const hex2hsl = require('./hex2hsl.js');
const isMacOS = process.platform === 'darwin';

const defaultMiniPlayerSize = { width: 380, height: 590 };
const minimumMiniPlayerSize = { width: 275, height: 200 };

function getMiniPlayerGeometry(screen, dimensions, position) {
    const primary = screen.getPrimaryDisplay();
    const hasPosition = Number.isFinite(position?.x) && Number.isFinite(position?.y);
    const nearest = hasPosition ? screen.getDisplayNearestPoint({ x: Math.round(position.x), y: Math.round(position.y) }) ?? primary : primary;
    const containsPoint = hasPosition && position.x >= nearest.workArea.x && position.y >= nearest.workArea.y &&
        position.x < nearest.workArea.x + nearest.workArea.width && position.y < nearest.workArea.y + nearest.workArea.height;
    const area = (containsPoint ? nearest : primary).workArea;
    const minWidth = Math.min(minimumMiniPlayerSize.width, area.width);
    const minHeight = Math.min(minimumMiniPlayerSize.height, area.height);
    const clampDimension = (value, fallback, min, max) => Math.min(max, Math.max(min, Math.round(Number.isFinite(value) && value > 0 ? value : fallback)));
    const width = clampDimension(dimensions?.width, defaultMiniPlayerSize.width, minWidth, area.width);
    const height = clampDimension(dimensions?.height, defaultMiniPlayerSize.height, minHeight, area.height);
    const clamp = (value, min, max) => Math.min(max, Math.max(min, Math.round(value)));
    return {
        width,
        height,
        minWidth,
        minHeight,
        ...(containsPoint
            ? { x: clamp(position.x, area.x, area.x + area.width - width), y: clamp(position.y, area.y, area.y + area.height - height) }
            : { center: true }),
    };
}

class MiniPlayer {
    constructor() {
        this.window = null;
        this.onPlayerActionCallback = null;
        this.lastPlayerState = null;
        this.lastSettingsState = null;
        this.appliedMacPinState = null;
        this.handleMiniPlayerEvents();
    }

    destroy() {
        if (this.window && !this.window.isDestroyed()) {
            this.window.close();
        } else {
            this.window = null;
        }
    }

    handleMiniPlayerEvents() {
        const isMiniPlayerEvent = (event) => this.window && !this.window.isDestroyed() && event.sender === this.window.webContents;

        electron.ipcMain.on('MINIPLAYER_TOGGLE_PIN', (event) => {
            if (!isMiniPlayerEvent(event)) return;
            this.togglePinned();
        });
        electron.ipcMain.on('MINIPLAYER_PLAYER_ACTION', (event, action, value) => {
            if (!isMiniPlayerEvent(event)) return;
            this.onPlayerActionCallback?.(action, value);
        });
        electron.ipcMain.on('MINIPLAYER_READY', (event) => {
            if (!isMiniPlayerEvent(event)) return;
            event.sender.send('MINIPLAYER_PLAYER_STATE', this.lastPlayerState);
            event.sender.send('MINIPLAYER_SETTINGS_STATE', this.lastSettingsState);
        });
    }

    createMiniPlayer() {
        if (this.window && !this.window.isDestroyed()) {
            if (this.window.isMinimized()) this.window.restore();
            this.window.show();
            this.window.focus();
            return this.window;
        }

        const dimensions = (this.lastSettingsState?.miniplayer?.saveDimensions ?? true) ? this.lastSettingsState?.miniplayer?.window : undefined;
        const position = this.lastSettingsState?.miniplayer?.savePosition ? this.lastSettingsState?.miniplayer?.window : undefined;
        const geometry = getMiniPlayerGeometry(electron.screen, dimensions, position);

        const allowedTrackColors = !this.lastSettingsState?.playerBarEnhancement?.disablePerTrackColors;
        const trackColor = this.lastPlayerState?.track?.derivedColors?.average;

        const backgroundColor = trackColor && allowedTrackColors ? hex2hsl(trackColor, 20).css : '#141414';

        const miniPlayerWindow = new electron.BrowserWindow({
            ...geometry,
            backgroundColor: backgroundColor,
            frame: isMacOS,
            resizable: true,
            minimizable: false,
            ...(isMacOS
                ? {
                      show: false,
                      titleBarStyle: 'hiddenInset',
                      trafficLightPosition: { x: 12, y: 10 },
                      maximizable: false,
                      fullscreenable: false,
                  }
                : {}),
            webPreferences: {
                devTools: true,
                webSecurity: true,
                spellcheck: false,
                nodeIntegration: false,
                contextIsolation: true,
                preload: path.join(__dirname, 'preload.js'),
            },
        });
        this.window = miniPlayerWindow;
        this.appliedMacPinState = null;

        if (isMacOS) miniPlayerWindow.setWindowButtonVisibility(true);

        let resizeTimer = null;
        let moveTimer = null;
        const saveWindowSize = () => {
            if (miniPlayerWindow.isDestroyed()) return;
            const bounds = isMacOS ? miniPlayerWindow.getNormalBounds() : null;
            const size = bounds ? [bounds.width, bounds.height] : miniPlayerWindow.getSize();
            store_js_1.set('modSettings.miniplayer.window.width', size[0]);
            store_js_1.set('modSettings.miniplayer.window.height', size[1]);
        };
        const saveWindowPosition = () => {
            if (miniPlayerWindow.isDestroyed()) return;
            const bounds = isMacOS ? miniPlayerWindow.getNormalBounds() : null;
            const position = bounds ? [bounds.x, bounds.y] : miniPlayerWindow.getPosition();
            store_js_1.set('modSettings.miniplayer.window.x', position[0]);
            store_js_1.set('modSettings.miniplayer.window.y', position[1]);
        };

        if (isMacOS) {
            miniPlayerWindow.on('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(saveWindowSize, 150);
            });
            miniPlayerWindow.on('move', () => {
                clearTimeout(moveTimer);
                moveTimer = setTimeout(saveWindowPosition, 150);
            });
            miniPlayerWindow.on('close', () => {
                clearTimeout(resizeTimer);
                clearTimeout(moveTimer);
                saveWindowSize();
                saveWindowPosition();
            });
        } else {
            miniPlayerWindow.on('resized', saveWindowSize);
            miniPlayerWindow.on('moved', saveWindowPosition);
        }

        miniPlayerWindow.once('ready-to-show', () => {
            if (miniPlayerWindow.isDestroyed() || this.window !== miniPlayerWindow) return;
            if (isMacOS) {
                this.applySettings();
                miniPlayerWindow.show();
            } else {
                miniPlayerWindow.show();
                this.applySettings();
            }
        });

        const keepWindowOnDisplay = () => {
            if (miniPlayerWindow.isDestroyed() || this.window !== miniPlayerWindow) return;
            const current = miniPlayerWindow.getBounds();
            const next = getMiniPlayerGeometry(electron.screen, current, current);
            const area = electron.screen.getPrimaryDisplay().workArea;
            const bounds = {
                x: next.center ? Math.round(area.x + (area.width - next.width) / 2) : next.x,
                y: next.center ? Math.round(area.y + (area.height - next.height) / 2) : next.y,
                width: next.width,
                height: next.height,
            };
            miniPlayerWindow.setMinimumSize?.(next.minWidth, next.minHeight);
            if (Object.keys(bounds).some((key) => bounds[key] !== current[key])) miniPlayerWindow.setBounds(bounds);
        };
        electron.screen.on('display-removed', keepWindowOnDisplay);
        electron.screen.on('display-metrics-changed', keepWindowOnDisplay);

        miniPlayerWindow.on('closed', () => {
            electron.screen.removeListener('display-removed', keepWindowOnDisplay);
            electron.screen.removeListener('display-metrics-changed', keepWindowOnDisplay);
            clearTimeout(resizeTimer);
            clearTimeout(moveTimer);
            if (this.window === miniPlayerWindow) {
                this.window = null;
                this.appliedMacPinState = null;
            }
        });

        const devUrl = pulsesyncDevConfig_js_1.pulseSyncDevConfig.miniPlayerUrl;
        const builtIndex = path.join(__dirname, 'renderer', 'index.html');

        if (devUrl) {
            miniPlayerWindow.loadURL(devUrl);
        } else if (fs.existsSync(builtIndex)) {
            miniPlayerWindow.loadFile(builtIndex);
        }

        return miniPlayerWindow;
    }

    applySettings() {
        if (!this.window || this.window.isDestroyed() || !this.lastSettingsState) return;

        const alwaysOnTop = this.lastSettingsState.miniplayer?.window?.alwaysOnTop ?? true;
        if (isMacOS) {
            if (this.appliedMacPinState !== alwaysOnTop) {
                this.appliedMacPinState = alwaysOnTop;
                this.window.setAlwaysOnTop(alwaysOnTop, 'floating');
                this.window.setVisibleOnAllWorkspaces(alwaysOnTop, { visibleOnFullScreen: alwaysOnTop });
            }
            return;
        }

        this.window.setAlwaysOnTop(alwaysOnTop, 'normal');
        this.window.setSkipTaskbar(alwaysOnTop ? (this.lastSettingsState.miniplayer?.skipTaskbar ?? false) : false, 'normal');
    }

    updatePlayerState(data) {
        this.lastPlayerState = data;
        this.lastPlayerState.progress = data.progress.position;
        this.lastPlayerState.timestamp = Date.now();
        if (this.window && !this.window.isDestroyed()) {
            this.window.webContents.send('MINIPLAYER_PLAYER_STATE', this.lastPlayerState);
        }
    }

    updateSettingsState(data) {
        if (this.window && !this.window.isDestroyed()) {
            this.window.webContents.send('MINIPLAYER_SETTINGS_STATE', data);
        }
        this.lastSettingsState = data;
        this.applySettings();
    }

    onPlayerAction(callback) {
        this.onPlayerActionCallback = callback;
    }

    toggle() {
        if (this.window && !this.window.isDestroyed()) {
            if (isMacOS && this.window.isMinimized()) {
                this.createMiniPlayer();
                return;
            }
            this.destroy();
        } else {
            this.createMiniPlayer();
        }
    }

    togglePinned() {
        if (this.lastSettingsState?.miniplayer?.window?.alwaysOnTop ?? true) {
            store_js_1.set('modSettings.miniplayer.window.alwaysOnTop', false);
        } else {
            store_js_1.set('modSettings.miniplayer.window.alwaysOnTop', true);
        }
    }
}

exports.MiniPlayer = MiniPlayer;
exports.getMiniPlayer = (() => {
    let miniPlayer;
    return () => {
        if (!miniPlayer) {
            miniPlayer = new MiniPlayer();
        }
        return miniPlayer;
    };
})();
