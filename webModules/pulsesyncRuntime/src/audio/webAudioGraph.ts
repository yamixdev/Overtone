import type { UnknownRecord } from '../contracts';
import { audioState, type AudioConnection, type AudioSinkId, type MutedAudioConnection } from './state';

type RuntimeAudioContext = AudioContext & {
    sinkId?: AudioSinkId;
    setSinkId?: (sinkId: AudioSinkId) => Promise<void>;
};

type RuntimeAudioContextConstructor = new (
    options?: AudioContextOptions & { sinkId?: AudioSinkId },
) => RuntimeAudioContext;
type AudioMethod = (this: AudioNode, ...args: any[]) => unknown;

function getOriginalConnect() {
    return (window.__pulseSyncYandexStationOriginalAudioNodeConnect ?? window.AudioNode?.prototype.connect) as
        | AudioMethod
        | undefined;
}

function getOriginalDisconnect() {
    return (window.__pulseSyncYandexStationOriginalAudioNodeDisconnect ?? window.AudioNode?.prototype.disconnect) as
        | AudioMethod
        | undefined;
}

function cloneSinkId(sinkId: unknown): AudioSinkId {
    return sinkId && typeof sinkId === 'object'
        ? ({ ...(sinkId as object) } as { type: 'none' })
        : typeof sinkId === 'string'
          ? sinkId
          : '';
}

function isSilentSinkId(sinkId: unknown): sinkId is { type: 'none' } {
    return Boolean(sinkId && typeof sinkId === 'object' && (sinkId as { type?: unknown }).type === 'none');
}

function areSinkIdsEqual(left: unknown, right: unknown) {
    if (isSilentSinkId(left) || isSilentSinkId(right)) {
        return isSilentSinkId(left) && isSilentSinkId(right);
    }

    return String(left ?? '') === String(right ?? '');
}

function rememberContextSinkId(context: RuntimeAudioContext) {
    if (!audioState.originalSinkIds.has(context)) {
        audioState.originalSinkIds.set(context, cloneSinkId(context.sinkId));
    }
}

async function applyContextSinkId(context: RuntimeAudioContext) {
    if (context.state === 'closed') {
        return false;
    }

    if (typeof context.setSinkId !== 'function') {
        if (audioState.parkingRequested) {
            throw new Error('AudioContext.setSinkId is unavailable; cannot release the exclusive endpoint');
        }

        return false;
    }

    rememberContextSinkId(context);

    const sinkId = audioState.parkingRequested
        ? { type: 'none' as const }
        : (audioState.originalSinkIds.get(context) ?? '');

    if (areSinkIdsEqual(context.sinkId, sinkId)) {
        return false;
    }

    await context.setSinkId(sinkId);

    return true;
}

function reportParking(state: UnknownRecord) {
    window.nativeAudioOutput?.reportWasapiExclusiveAudioParking?.(state);
}

function forgetContext(context: AudioContext) {
    audioState.contexts.delete(context);
    audioState.originalSinkIds.delete(context);
    audioState.muteGainByContext.delete(context);

    for (const source of audioState.graphConnections.keys()) {
        if (source.context === context) {
            audioState.graphConnections.delete(source);
        }
    }

    audioState.mutedConnections = audioState.mutedConnections.filter(
        (connection) => connection.source.context !== context,
    );
}

function registerContext(context: RuntimeAudioContext | undefined) {
    if (!context || typeof context.close !== 'function' || context.state === 'closed') {
        return;
    }

    if (!audioState.contexts.has(context)) {
        audioState.contexts.add(context);

        const onStateChange = () => {
            if (context.state === 'closed') {
                context.removeEventListener('statechange', onStateChange);
                forgetContext(context);
            }
        };

        context.addEventListener('statechange', onStateChange);
    }

    rememberContextSinkId(context);
    void applyContextSinkId(context).catch((error: unknown) => {
        console.warn('[PulseSync] Failed to park a new WebAudio context for WASAPI exclusive:', error);

        if (audioState.parkingRequested && audioState.parkingSignature) {
            reportParking({
                signature: audioState.parkingSignature,
                ready: false,
                error: error instanceof Error ? error.message : String(error),
                updatedAt: Date.now(),
            });
        }
    });
}

function createContextOptions(options: unknown) {
    if (!audioState.parkingRequested) {
        return options;
    }

    if (options == null) {
        return { sinkId: { type: 'none' as const } };
    }

    if (
        typeof options !== 'object' ||
        Array.isArray(options) ||
        Object.prototype.hasOwnProperty.call(options, 'sinkId')
    ) {
        return options;
    }

    return { ...options, sinkId: { type: 'none' as const } };
}

function wrapContextConstructor(propertyName: 'AudioContext' | 'webkitAudioContext') {
    const runtimeWindow = window as typeof window & Record<string, any>;
    const OriginalAudioContext = runtimeWindow[propertyName] as RuntimeAudioContextConstructor | undefined;

    if (
        typeof OriginalAudioContext !== 'function' ||
        (OriginalAudioContext as any).__pulseSyncWasapiSilentSinkWrapped
    ) {
        return;
    }

    const PulseSyncAudioContext = function (this: unknown, ...args: any[]) {
        const options = createContextOptions(args[0]);
        let context: RuntimeAudioContext;

        try {
            const constructorArgs = args.length ? [options, ...args.slice(1)] : options === undefined ? [] : [options];

            context = new OriginalAudioContext(...(constructorArgs as [AudioContextOptions]));
        } catch (error) {
            if (options === args[0]) {
                throw error;
            }

            context = new OriginalAudioContext(...(args as [AudioContextOptions]));
        }

        registerContext(context);

        return context;
    } as unknown as RuntimeAudioContextConstructor;

    Object.defineProperty(PulseSyncAudioContext, '__pulseSyncWasapiSilentSinkWrapped', { value: true });
    Object.setPrototypeOf(PulseSyncAudioContext, OriginalAudioContext);
    PulseSyncAudioContext.prototype = OriginalAudioContext.prototype;
    runtimeWindow[propertyName] = PulseSyncAudioContext;
}

function installSilentSinkMonitor() {
    wrapContextConstructor('AudioContext');
    wrapContextConstructor('webkitAudioContext');
}

async function syncWebAudioSink() {
    installSilentSinkMonitor();

    const contexts = [...audioState.contexts].filter((context) => {
        if (context.state !== 'closed') {
            return true;
        }

        forgetContext(context);

        return false;
    });

    if (audioState.parkingRequested && !contexts.length) {
        throw new Error('No live AudioContext was discovered for WASAPI parking');
    }

    await Promise.all(contexts.map((context) => applyContextSinkId(context)));

    return contexts.length;
}

export function syncWasapiAudioParking(state: Record<string, any> | null) {
    const session = state?.session;
    const shouldPark = Boolean(
        state?.captureActive === true && session?.audioParkingRequired === true && session?.signature,
    );

    if (!shouldPark) {
        if (!audioState.parkingRequested) {
            return;
        }

        audioState.parkingRequested = false;
        audioState.parkingSignature = null;
        audioState.parkingInFlightSignature = null;
        audioState.parkingAcknowledgedSignature = null;
        audioState.parkingGeneration += 1;
        void syncWebAudioSink().catch((error) =>
            console.warn('[PulseSync] Failed to restore WebAudio sink after WASAPI exclusive:', error),
        );

        return;
    }

    const signature = session.signature as string;

    if (audioState.parkingSignature !== signature) {
        audioState.parkingRequested = true;
        audioState.parkingSignature = signature;
        audioState.parkingInFlightSignature = null;
        audioState.parkingAcknowledgedSignature = null;
        audioState.parkingGeneration += 1;
    }

    if (
        session.waitingForAudioParking !== true ||
        audioState.parkingInFlightSignature === signature ||
        audioState.parkingAcknowledgedSignature === signature
    ) {
        return;
    }

    const generation = audioState.parkingGeneration;

    audioState.parkingInFlightSignature = signature;
    void syncWebAudioSink()
        .then((contextCount) => {
            if (generation !== audioState.parkingGeneration || audioState.parkingSignature !== signature) {
                return;
            }

            audioState.parkingInFlightSignature = null;
            audioState.parkingAcknowledgedSignature = signature;
            reportParking({ signature, ready: true, contextCount, updatedAt: Date.now() });
        })
        .catch((error: unknown) => {
            if (generation !== audioState.parkingGeneration || audioState.parkingSignature !== signature) {
                return;
            }

            audioState.parkingInFlightSignature = null;
            reportParking({
                signature,
                ready: false,
                error: error instanceof Error ? error.message : String(error),
                updatedAt: Date.now(),
            });
        });
}

function getOutputConnection(source: AudioNode, args: any[]): AudioConnection | undefined {
    const [destination, output, input] = args;
    const context = source.context as RuntimeAudioContext;

    if (typeof context.close !== 'function' || context.state === 'closed' || destination !== context.destination) {
        return;
    }

    return {
        source,
        destination,
        output: typeof output === 'number' ? output : 0,
        input: typeof input === 'number' ? input : 0,
    };
}

function rememberConnection(connection: AudioConnection) {
    const { source, destination, output, input } = connection;
    const records = audioState.graphConnections.get(source) ?? [];

    if (
        !records.some(
            (record) => record.destination === destination && record.output === output && record.input === input,
        )
    ) {
        records.push(connection);
        audioState.graphConnections.set(source, records);
    }
}

function matchesDisconnect(connection: AudioConnection, args: any[]) {
    if (!args.length) {
        return true;
    }

    const { destination, output, input } = connection;

    if (typeof args[0] === 'number') {
        return args[0] === output;
    }

    return (
        args[0] === destination &&
        (args.length < 2 || (args[1] ?? 0) === output) &&
        (args.length < 3 || (args[2] ?? 0) === input)
    );
}

function forgetConnections(source: AudioNode, args: any[]) {
    const records = audioState.graphConnections.get(source);

    if (!records) {
        return;
    }

    const remaining = records.filter((record) => !matchesDisconnect(record, args));

    if (remaining.length) {
        audioState.graphConnections.set(source, remaining);
    } else {
        audioState.graphConnections.delete(source);
    }
}

function getMuteGain(context: BaseAudioContext) {
    if (!context?.createGain) {
        return null;
    }

    let gain = audioState.muteGainByContext.get(context);

    if (gain) {
        return gain;
    }

    gain = context.createGain();
    gain.gain.value = 0;
    audioState.muteGainNodes.add(gain);
    audioState.muteGainByContext.set(context, gain);

    return gain;
}

function routeThroughMute(connection: AudioConnection, disconnectOriginal: boolean) {
    const { source, destination, output, input } = connection;

    if (audioState.muteGainNodes.has(source as GainNode)) {
        return false;
    }

    if (
        audioState.mutedConnections.some(
            (other) =>
                other.source === source &&
                other.destination === destination &&
                other.output === output &&
                other.input === input,
        )
    ) {
        return true;
    }

    const connect = getOriginalConnect();
    const disconnect = getOriginalDisconnect();

    if (!connect || !disconnect) {
        return false;
    }

    const muteGain = getMuteGain(source.context);

    if (!muteGain) {
        return false;
    }

    try {
        connect.call(muteGain, destination, 0, input);
    } catch {
        return false;
    }

    const muted = { ...connection, muteGain };

    try {
        connect.call(source, muteGain, output, 0);

        if (disconnectOriginal) {
            disconnect.call(source, destination, output, input);
        }

        audioState.mutedConnections.push(muted);

        return true;
    } catch {
        unrouteMuted(muted, false);

        return false;
    }
}

function unrouteMuted(connection: MutedAudioConnection, restoreOriginal = true) {
    const connect = getOriginalConnect();
    const disconnect = getOriginalDisconnect();

    if (!connect || !disconnect) {
        return;
    }

    try {
        disconnect.call(connection.source, connection.muteGain, connection.output, 0);
    } catch {}

    if (
        !audioState.mutedConnections.some(
            (other) =>
                other.muteGain === connection.muteGain &&
                other.destination === connection.destination &&
                other.input === connection.input,
        )
    ) {
        try {
            disconnect.call(connection.muteGain, connection.destination, 0, connection.input);
        } catch {}
    }

    if (!restoreOriginal) {
        return;
    }

    try {
        connect.call(connection.source, connection.destination, connection.output, connection.input);
    } catch {}
}

function removeMutedConnections(source: AudioNode, args: any[]) {
    let removed = false;

    for (let index = audioState.mutedConnections.length - 1; index >= 0; index -= 1) {
        const connection = audioState.mutedConnections[index];

        if (connection.source !== source) {
            continue;
        }

        if (!matchesDisconnect(connection, args)) {
            continue;
        }

        audioState.mutedConnections.splice(index, 1);
        unrouteMuted(connection, false);
        removed = true;
    }

    return removed;
}

function isGainMuted() {
    return audioState.localMuted || audioState.wasapiOutputActive;
}

export function installWebAudioGraphMonitor() {
    if (!window.AudioNode?.prototype || window.__pulseSyncYandexStationAudioGraphMonitorInstalled) {
        return;
    }

    const originalConnect = window.AudioNode.prototype.connect as AudioMethod;
    const originalDisconnect = window.AudioNode.prototype.disconnect as AudioMethod;

    window.__pulseSyncYandexStationAudioGraphMonitorInstalled = true;
    window.__pulseSyncYandexStationOriginalAudioNodeConnect = originalConnect;
    window.__pulseSyncYandexStationOriginalAudioNodeDisconnect = originalDisconnect;
    window.AudioNode.prototype.connect = function (this: AudioNode, ...args: any[]) {
        const connection = getOutputConnection(this, args);
        const result =
            connection && isGainMuted() && routeThroughMute(connection, false)
                ? connection.destination
                : originalConnect.apply(this, args);

        registerContext(this.context as RuntimeAudioContext);

        if (connection) {
            rememberConnection(connection);
        }

        return result;
    } as typeof AudioNode.prototype.connect;
    window.AudioNode.prototype.disconnect = function (this: AudioNode, ...args: any[]) {
        if (removeMutedConnections(this, args) && args.length && typeof args[0] !== 'number') {
            forgetConnections(this, args);

            return;
        }

        const result = originalDisconnect.apply(this, args);

        forgetConnections(this, args);

        return result;
    } as typeof AudioNode.prototype.disconnect;
}

export function syncLocalAudioGainMute() {
    installWebAudioGraphMonitor();

    if (!isGainMuted()) {
        while (audioState.mutedConnections.length) {
            unrouteMuted(audioState.mutedConnections.shift() as MutedAudioConnection, true);
        }

        return;
    }

    audioState.graphConnections.forEach((connections) => {
        connections.forEach((connection) => routeThroughMute(connection, true));
    });
}

export function setLocalAudioMuted(muted: boolean) {
    audioState.localMuted = muted;
    syncLocalAudioGainMute();
}
