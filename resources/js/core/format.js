/**
 * Small formatting helpers shared by every feature.
 */

const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
};

export function escapeHtml(value = '') {
    return String(value).replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);
}

export function initials(name = '', fallback = '?') {
    const parts = String(name)
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (!parts.length) {
        return fallback.toUpperCase().slice(0, 2);
    }

    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }

    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function handleOf(user) {
    if (!user) return 'aura';
    const email = String(user.email || '').split('@')[0];
    const base = email || user.name || 'aura';

    return base
        .toLowerCase()
        .replace(/[^a-z0-9._]/g, '')
        .slice(0, 22) || 'aura';
}

export function firstName(name = '') {
    return String(name).trim().split(/\s+/)[0] || 'Sahabat';
}

export function formatCount(value) {
    const number = Number(value) || 0;
    if (number < 1000) return String(number);
    if (number < 1_000_000) return `${(number / 1000).toFixed(number < 10_000 ? 1 : 0).replace('.', ',').replace(/,0$/, '')}rb`;
    return `${(number / 1_000_000).toFixed(1).replace('.', ',').replace(/,0$/, '')}jt`;
}

export function plural(value, word) {
    return `${formatCount(value)} ${word}`;
}

export function richText(raw = '') {
    let text = escapeHtml(raw);

    // URLs
    text = text.replace(/(https?:\/\/[^\s<]+[^\s<.,:;"')\]}])/g, (url) => {
        const trimmed = url.replace(/^https?:\/\//, '');
        return `<a href="${url}" target="_blank" rel="noopener noreferrer">${trimmed}</a>`;
    });

    // Hashtags (# followed by letters, numbers or underscore)
    text = text.replace(/(^|\s)(#[\p{L}\p{N}_]{1,40})/gu, (match, prefix, tag) => {
        return `${prefix}<a class="tag-link" href="#/explore?tag=${encodeURIComponent(tag.slice(1))}" data-tag="${escapeHtml(tag.slice(1))}">${tag}</a>`;
    });

    // Mentions (@name)
    text = text.replace(/(^|\s)(@[\p{L}\p{N}._]{1,30})/gu, (match, prefix, mention) => {
        return `${prefix}<span class="mention-link">${mention}</span>`;
    });

    return text.replace(/\n/g, '<br>');
}

export function extractHashtags(posts = []) {
    const counts = new Map();

    posts.forEach((post) => {
        const matches = String(post.content || '').match(/#[\p{L}\p{N}_]{1,40}/gu) || [];
        matches.forEach((tag) => {
            const clean = tag.slice(1).toLowerCase();
            if (!clean) return;
            counts.set(clean, (counts.get(clean) || 0) + 1);
        });
    });

    return [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([tag, count]) => ({ tag, count }));
}

export function safeImageUrl(url) {
    if (!url) return '';

    try {
        const parsed = new URL(String(url).trim(), window.location.origin);
        if (!['http:', 'https:'].includes(parsed.protocol)) return '';
        if (parsed.protocol === window.location.protocol && parsed.host === window.location.host) {
            return parsed.pathname + parsed.search;
        }
        return parsed.toString();
    } catch {
        return '';
    }
}

export function debounce(fn, delay = 260) {
    let timer;
    return (...args) => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => fn(...args), delay);
    };
}

export function sleep(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName?.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
}

export function clampText(value, length = 72) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    return text.length > length ? `${text.slice(0, length - 1)}…` : text;
}

export function shortcutLabel() {
    const platform = typeof navigator !== 'undefined' ? navigator.platform || '' : '';
    return /Mac|iPhone|iPad/.test(platform) ? '⌘K' : 'Ctrl K';
}

export function greeting() {
    const hour = new Date().getHours();
    if (hour < 5) return 'Selamat malam';
    if (hour < 11) return 'Selamat pagi';
    if (hour < 15) return 'Selamat siang';
    if (hour < 19) return 'Selamat sore';
    return 'Selamat malam';
}

export function longDate(date = new Date()) {
    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(date));
}

export function monthYear(date) {
    if (!date) return 'Baru bergabung';
    return new Intl.DateTimeFormat('id-ID', {
        month: 'long',
        year: 'numeric',
    }).format(new Date(date));
}
