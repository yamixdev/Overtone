/**
 * Coalesce concurrent read-only resource requests for a single addon lifetime.
 * Completed results are deliberately not cached: native DTOs can depend on the
 * active account and library state.
 */
export function createPendingResourceReads(limit = 64) {
    type ReadGroup = { entries: Map<string, Promise<unknown>>; callers: number };

    let byLifetime = new WeakMap<AbortSignal, ReadGroup>();

    return {
        reset() {
            byLifetime = new WeakMap();
        },
        run<T>(signal: AbortSignal, key: string, load: () => Promise<T>): Promise<T> {
            signal.throwIfAborted();

            let group = byLifetime.get(signal);

            if (!group) {
                group = { entries: new Map(), callers: 0 };
                byLifetime.set(signal, group);
            }

            if (group.callers >= limit) {
                throw new RangeError('Too many pending resource reads');
            }

            const scope = group;

            scope.callers++;

            const clearScope = () => {
                if (!scope.entries.size && !scope.callers && byLifetime.get(signal) === scope) {
                    byLifetime.delete(signal);
                }
            };
            let request = scope.entries.get(key) as Promise<T> | undefined;

            if (!request) {
                const remove = () => {
                    if (scope.entries.get(key) === request) {
                        scope.entries.delete(key);
                    }

                    signal.removeEventListener('abort', remove);
                    clearScope();
                };

                request = Promise.resolve()
                    .then(() => {
                        signal.throwIfAborted();

                        return load();
                    })
                    .finally(remove);
                scope.entries.set(key, request);
                signal.addEventListener('abort', remove, { once: true });
            }

            return request.finally(() => {
                scope.callers--;
                clearScope();
            });
        },
    };
}
