import { getToken, clearSession } from './session';

const API_BASE = '/api/v1';

export class ApiError extends Error {
    constructor(message, status, payload) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.payload = payload;
        this.fields = extractFields(payload);
    }
}

function extractFields(payload) {
    if (!payload || typeof payload !== 'object') return {};

    const source = payload.errors || (typeof payload.message === 'object' ? payload.message : null);
    if (!source || typeof source !== 'object') return {};

    return Object.fromEntries(
        Object.entries(source).map(([field, value]) => [field, Array.isArray(value) ? value[0] : String(value)])
    );
}

function extractMessage(payload, status) {
    if (!payload) {
        if (status === 401) return 'Sesi kamu sudah berakhir. Silakan masuk kembali.';
        if (status === 404) return 'Yang kamu cari tidak ditemukan.';
        if (status >= 500) return 'Server sedang bermasalah. Coba lagi sebentar lagi.';
        return 'Terjadi kesalahan. Coba lagi.';
    }

    if (typeof payload === 'string') return payload;
    if (typeof payload.message === 'string') return payload.message;
    if (typeof payload.error === 'string') return payload.error;

    const fields = extractFields(payload);
    if (Object.keys(fields).length) return Object.values(fields)[0];

    if (Array.isArray(payload) && payload.length) return String(payload[0]);

    return 'Terjadi kesalahan. Coba lagi.';
}

async function request(path, { method = 'GET', body, auth = true, headers = {} } = {}) {
    const token = getToken();
    const finalHeaders = {
        Accept: 'application/json',
        ...headers,
    };

    if (body !== undefined) finalHeaders['Content-Type'] = 'application/json';
    if (auth && token) finalHeaders.Authorization = `Bearer ${token}`;

    let response;
    try {
        response = await fetch(`${API_BASE}${path}`, {
            method,
            headers: finalHeaders,
            body: body === undefined ? undefined : JSON.stringify(body),
        });
    } catch {
        throw new ApiError('Tidak dapat terhubung ke server. Periksa jaringanmu.', 0, null);
    }

    let payload = null;
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
        try {
            payload = await response.json();
        } catch {
            payload = null;
        }
    } else {
        try {
            payload = await response.text();
        } catch {
            payload = null;
        }
    }

    if (!response.ok) {
        if (response.status === 401 && auth) {
            clearSession();
            window.dispatchEvent(new CustomEvent('aura:unauthorized'));
        }

        throw new ApiError(extractMessage(payload, response.status), response.status, payload);
    }

    return payload;
}

export const api = {
    auth: {
        login: (credentials) => request('/login', { method: 'POST', body: credentials, auth: false }),
        register: (details) => request('/register', { method: 'POST', body: details, auth: false }),
        me: () => request('/me'),
        logout: () => request('/logout', { method: 'POST' }),
    },
    posts: {
        list: () => request('/posts'),
        show: (id) => request(`/posts/${id}`),
        create: (data) => request('/posts', { method: 'POST', body: data }),
        update: (id, data) => request(`/posts/${id}`, { method: 'PUT', body: data }),
        remove: (id) => request(`/posts/${id}`, { method: 'DELETE' }),
    },
    comments: {
        create: (data) => request('/comments', { method: 'POST', body: data }),
        remove: (id) => request(`/comments/${id}`, { method: 'DELETE' }),
    },
    likes: {
        create: (postId) => request('/likes', { method: 'POST', body: { post_id: postId } }),
        remove: (id) => request(`/likes/${id}`, { method: 'DELETE' }),
    },
    messages: {
        inbox: () => request('/messages'),
        thread: (userId) => request(`/messages/conversation/${userId}`),
        send: (data) => request('/messages', { method: 'POST', body: data }),
        remove: (id) => request(`/messages/${id}`, { method: 'DELETE' }),
    },
    users: {
        list: (search = '') => request(`/users${search ? `?q=${encodeURIComponent(search)}` : ''}`),
        show: (id) => request(`/users/${id}`),
    },
};

export const apiUrl = (path = '') => `${API_BASE}${path}`;
