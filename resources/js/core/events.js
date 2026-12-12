/**
 * A featherweight event bus so features can stay decoupled.
 */
const listeners = new Map();

export function on(event, callback) {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(callback);

    return () => off(event, callback);
}

export function off(event, callback) {
    listeners.get(event)?.delete(callback);
}

export function emit(event, payload) {
    listeners.get(event)?.forEach((callback) => {
        try {
            callback(payload);
        } catch (error) {
            console.error(`[aura] listener error on "${event}"`, error);
        }
    });
}

export function once(event, callback) {
    const unsubscribe = on(event, (payload) => {
        unsubscribe();
        callback(payload);
    });

    return unsubscribe;
}
