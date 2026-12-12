import { emit } from '../../core/events';

const KEY = 'aura.bookmarks';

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
    emit('bookmarks:changed', read());
}

export function bookmarkedIds() {
    return read();
}

export function isBookmarked(postId) {
    return read().includes(Number(postId));
}

export function toggleBookmark(postId) {
    const id = Number(postId);
    const ids = read();
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    write(next);
    return next.includes(id);
}

export function bookmarkedCount() {
    return read().length;
}

export function clearBookmarks() {
    write([]);
}
