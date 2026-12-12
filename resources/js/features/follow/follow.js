import { emit } from '../../core/events';

const KEY = 'aura.following';

function read() {
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.map(Number) : [];
    } catch {
        return [];
    }
}

function write(ids) {
    try {
        localStorage.setItem(KEY, JSON.stringify([...new Set(ids)]));
    } catch {
        /* ignore */
    }
    emit('following:changed', read());
}

export function followingIds() {
    return read();
}

export function isFollowing(userId) {
    return read().includes(Number(userId));
}

export function toggleFollowing(userId) {
    const id = Number(userId);
    const ids = read();
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    write(next);
    return next.includes(id);
}

export function followingCount() {
    return read().length;
}
