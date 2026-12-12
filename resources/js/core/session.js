const TOKEN_KEY = 'aura.token';
const USER_KEY = 'aura.user';

export function getToken() {
    try {
        return localStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

export function getStoredUser() {
    try {
        const raw = localStorage.getItem(USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function setToken(token) {
    try {
        localStorage.setItem(TOKEN_KEY, token);
    } catch {
        /* storage unavailable */
    }
}

export function setStoredUser(user) {
    try {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
        /* storage unavailable */
    }
}

export function storeSession(token, user = null) {
    if (token) setToken(token);
    if (user) setStoredUser(user);
}

export function clearSession() {
    try {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
    } catch {
        /* storage unavailable */
    }
}

export function decodeToken(token = getToken()) {
    if (!token) return null;

    try {
        const payload = token.split('.')[1];
        const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
        const decoded = decodeURIComponent(
            atob(normalized)
                .split('')
                .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`)
                .join('')
        );
        return JSON.parse(decoded);
    } catch {
        return null;
    }
}

export function isAuthenticated() {
    return Boolean(getToken());
}
