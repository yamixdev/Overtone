import type { DownloadOperation } from './downloads';

type Cleanup = () => void;
type Subscription<Args extends unknown[]> = (listener: (...args: Args) => void) => Cleanup;
type Snapshot = Record<string, unknown>;
type StationResult = { ok?: boolean; reason?: string; [key: string]: unknown };

export type LocalAddonSettingValue = boolean | number | string;
export type LocalAddonSetting = { id: string; name: string; description: string } & (
    | { type: 'button'; value: boolean }
    | { type: 'text'; value: string }
    | { type: 'slider'; value: number; min: number; max: number; step: number }
    | { type: 'selector'; value: LocalAddonSettingValue; options: { label: string; value: LocalAddonSettingValue }[] }
);

export type LocalAddon = {
    id: string;
    name: string;
    type: 'theme' | 'web-addon';
    version: string;
    enabled: boolean;
    quarantined: boolean;
    allowedUrls?: string[];
    settings?: LocalAddonSetting[];
};

export type LocalAddonRequest =
    | { action: 'list' | 'install' }
    | { action: 'set-enabled'; id: string; enabled: boolean }
    | { action: 'set-setting'; id: string; key: string; value: LocalAddonSettingValue }
    | { action: 'remove' | 'retry'; id: string };

export type UgcLoudnessTrack = {
    id: string | number;
    durationMs: number;
    title: string;
    version?: string | null;
    trackSource: string;
};

export type UgcLoudnessProgress = {
    operationId: string;
    track: UgcLoudnessTrack;
    stage: 'queued' | 'downloading' | 'analyzing' | 'saving' | 'ready' | 'error' | 'cancelled';
    progress: number | null;
    r128: { i: number; tp: number } | null;
};

export type PulseSyncDesktopBridge = {
    downloads: {
        startAddon: (trackIds: string[], ownerId: string, operationId: string) => Promise<DownloadOperation>;
        cancelAddon: (operationId: string, ownerId: string) => Promise<boolean>;
        onAddonProgress: Subscription<[ownerId: string, operation: DownloadOperation]>;
        currentTrack: (trackId?: unknown) => void;
        track: (trackId: unknown, name?: string) => void;
        tracks: (trackIds: string[], type: string, name: string) => void;
        cancel: (operation: unknown) => void;
        onProgress: Subscription<[id: string, progress: number, nonce?: number, label?: string, createNonce?: number]>;
    };
    settings: {
        get: (key: string) => Promise<unknown>;
        set: (key: string, value: unknown) => Promise<unknown>;
        selectDirectory: (key: string) => Promise<unknown>;
        getAddonSnapshot: <T = unknown>() => Promise<T>;
        setAutoStartup: (enabled: boolean) => void;
        setShortcutsRecording: (recording: boolean) => void;
        onChange: Subscription<[key: string, value: unknown]>;
        onAddonChange: Subscription<[payload: Snapshot]>;
        onOpenDeeplink: Subscription<[pathname: string]>;
    };
    addons: {
        manageLocal?: (request: LocalAddonRequest) => Promise<LocalAddon[]>;
        getLegacySnapshot: <T = unknown>() => Promise<T>;
        getWebHostSnapshot: <T = unknown>() => Promise<T>;
        recover: <T = unknown>(
            request:
                | {
                      runtime: 'webhost';
                      action: 'quarantine' | 'retry' | 'complete';
                      addonId: string;
                      fingerprint: string;
                      reason?: string;
                      details?: string;
                  }
                | {
                      runtime: 'legacy';
                      action: 'begin' | 'complete' | 'failure';
                      asset: { id: string; fingerprint: string; name: string; kind: string; isSystem: boolean };
                      reason?: string;
                  },
        ) => Promise<T>;
        onLegacyChange: Subscription<[snapshot: unknown]>;
        onWebHostChange: Subscription<[snapshot: unknown]>;
    };
    webHost: {
        reportHealth: (state: {
            status: 'booting' | 'ready' | 'failed';
            apiVersion?: number;
            message?: string;
        }) => void;
    };
    station: {
        getState: () => Promise<unknown>;
        selectSpeaker: (deviceId: string) => Promise<StationResult>;
        clearSpeaker: () => Promise<StationResult>;
        control: (action: string, payload: Snapshot) => Promise<StationResult>;
        onState: Subscription<[state: unknown]>;
        onPlaybackState: Subscription<[state: Snapshot]>;
    };
    audio: {
        getUgcLoudness: (track: UgcLoudnessTrack) => Promise<{ i: number; tp: number } | null>;
        onUgcLoudnessProgress: Subscription<[state: UgcLoudnessProgress]>;
        onFormatChanged: Subscription<[format: unknown]>;
        onWasapiStateChanged: Subscription<[state: unknown]>;
    };
    notifications: {
        show: (options: { ownerId?: string; message: string; durationMs?: number }) => Promise<unknown>;
        onCreate: Subscription<
            [
                id: string,
                message: string,
                buttonLabel: string | false,
                nonce?: number,
                action?: string,
                payload?: unknown,
            ]
        >;
        onDismiss: Subscription<[id: string, nonce?: number, createNonce?: number]>;
        onValidationConnectionError: Subscription<[state: { failed: boolean; blocking: boolean }]>;
    };
    updates: {
        download: () => Promise<boolean>;
        install: () => Promise<boolean>;
        manage: (action: 'check-client' | 'check-components' | 'clear-cache') => Promise<void>;
        onAvailable: Subscription<[currentVersion: string, newVersion: string, nonce?: number, portable?: boolean, progress?: number]>;
    };
    app: {
        restart: () => void;
        cancelStallRestart: () => void;
        isPremiumUser: () => Promise<unknown>;
        onGpuStall: Subscription<[reason?: string, nonce?: number]>;
        onStall: Subscription<[state: unknown]>;
    };
    player: {
        onApiRequest: Subscription<[request: Snapshot]>;
        onCurrentTrackRequest: Subscription<[]>;
        reportYnisonState: (state: Snapshot) => void;
    };
    lastfm: { onUserInfoChanged: Subscription<[user: unknown]> };
    miniplayer: { toggle: () => void };
};

export type MusicDesktopBridge = {
    runtime: { platform: string };
    app?: { getMemoryDiagnostics: () => Promise<unknown> };
    window?: { getVisibility: () => boolean | undefined; onVisibilityChanged: Subscription<[visible: boolean]> };
    authorization?: { getPassportLogin: () => Promise<string | undefined> };
    pulsesync: PulseSyncDesktopBridge;
};
