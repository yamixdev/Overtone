/**
 * One transport subscription per event group, with independently disposable
 * registrations even when the same callback is added more than once.
 */
export function createSubscriptionTracker(limit = 128) {
    const groups = new WeakMap<object, Map<unknown, number>>()
    let count = 0

    return {
        subscribe<T>(
            listeners: Set<(value: T) => void>,
            listener: (value: T) => void,
            signal: AbortSignal,
            onFirst: () => void,
            onLast: () => void,
        ) {
            if (signal.aborted) {
                return () => false
            }

            if (count >= limit) {
                throw new RangeError('Too many addon subscriptions')
            }

            let refs = groups.get(listeners)

            if (!refs) {
                refs = new Map()
                groups.set(listeners, refs)
            }

            const group = refs
            const first = listeners.size === 0

            group.set(listener, (group.get(listener) ?? 0) + 1)
            listeners.add(listener)
            count++

            let active = true
            const dispose = () => {
                if (!active) {
                    return false
                }

                active = false
                signal.removeEventListener('abort', dispose)
                count--

                const remaining = (group.get(listener) ?? 1) - 1

                if (remaining > 0) {
                    group.set(listener, remaining)
                } else {
                    group.delete(listener)
                    listeners.delete(listener)
                }

                if (!listeners.size) {
                    try {
                        onLast()
                    } catch {
                        // The native side also disposes its subscriptions when an addon is destroyed.
                    }
                }

                return true
            }

            signal.addEventListener('abort', dispose, { once: true })

            try {
                if (first) {
                    onFirst()
                }
            } catch (error) {
                dispose()
                throw error
            }

            return dispose
        },
    }
}
