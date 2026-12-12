/**
 * Friendly Indonesian relative timestamps.
 */
export function timeAgo(input) {
    if (!input) return 'baru saja';

    const date = new Date(String(input).replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return 'baru saja';

    const seconds = Math.round((Date.now() - date.getTime()) / 1000);

    if (seconds < 45) return 'baru saja';
    if (seconds < 90) return '1 mnt';

    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return `${minutes} mnt`;

    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} jam`;

    const days = Math.round(hours / 24);
    if (days < 7) return `${days} hr`;

    if (date.getFullYear() === new Date().getFullYear()) {
        return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(date);
    }

    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

export function timeAgoLong(input) {
    if (!input) return 'baru saja';
    const date = new Date(String(input).replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return 'baru saja';

    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return 'baru saja';
    if (minutes < 60) return `${minutes} menit yang lalu`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam yang lalu`;

    const days = Math.floor(hours / 24);
    if (days === 1) return 'kemarin';
    if (days < 7) return `${days} hari yang lalu`;

    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export function clockTime(input) {
    if (!input) return '';
    const date = new Date(String(input).replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' }).format(date);
}

export function dayLabel(input) {
    const date = new Date(String(input).replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return '';

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const sameDay = (a, b) =>
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();

    if (sameDay(date, today)) return 'Hari ini';
    if (sameDay(date, yesterday)) return 'Kemarin';

    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    }).format(date);
}

export function fullTimestamp(input) {
    if (!input) return '';
    const date = new Date(String(input).replace(' ', 'T'));
    if (Number.isNaN(date.getTime())) return '';

    return new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}
