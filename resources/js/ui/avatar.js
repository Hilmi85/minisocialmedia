import { escapeHtml, initials, handleOf } from '../core/format';

const palettes = [
    ['#006867', '#00827F'],
    ['#705300', '#806200'],
    ['#88452D', '#A05437'],
    ['#005B65', '#006F77'],
    ['#6D5300', '#806300'],
    ['#141414', '#485452'],
    ['#78432F', '#965039'],
    ['#005B65', '#007680'],
    ['#734B28', '#8D5B2D'],
    ['#075E5D', '#0B7871'],
];

const sizes = {
    xs: 'h-7 w-7 text-[10px]',
    sm: 'h-9 w-9 text-[11px]',
    md: 'h-11 w-11 text-[13px]',
    lg: 'h-14 w-14 text-base',
    story: 'h-16 w-16 text-lg',
    xl: 'h-20 w-20 text-xl',
    '2xl': 'h-28 w-28 text-3xl',
};

function gradientFor(seed) {
    let hash = 0;
    const value = String(seed || 'aura');
    for (let index = 0; index < value.length; index += 1) {
        hash = value.charCodeAt(index) + ((hash << 5) - hash);
    }
    return palettes[Math.abs(hash) % palettes.length];
}

export function avatar(userOrName, options = {}) {
    const {
        size = 'md',
        ring = false,
        online = false,
        className = '',
        title = '',
        glow = false,
    } = options;

    const isObject = userOrName && typeof userOrName === 'object';
    const name = isObject ? userOrName.name : userOrName;
    const email = isObject ? userOrName.email : '';
    const seed = `${name || ''}${email || ''}`;
    const [from, to] = gradientFor(seed);
    const label = initials(name || email || 'Aura');
    const sizeClass = sizes[size] || sizes.md;

    return `
        <span class="relative inline-flex shrink-0 ${sizeClass} ${className}" ${title ? `title="${escapeHtml(title)}"` : ''}>
            ${ring ? '<span class="absolute -inset-[3px] rounded-full auth-ring opacity-90"></span>' : ''}
            <span
                class="relative inline-flex h-full w-full items-center justify-center overflow-hidden rounded-full font-bold tracking-wide text-white ${glow ? 'shadow-glow' : 'shadow-sm'}"
                style="background-image: linear-gradient(140deg, ${from}, ${to});"
            >
                <span class="relative z-[1]">${escapeHtml(label)}</span>
                <span class="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/10"></span>
            </span>
            ${online ? '<span class="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-surface bg-mint"></span>' : ''}
        </span>
    `;
}

export function avatarLink(user, options = {}) {
    const { href = '#', className = '', ...rest } = options;
    return `<a href="${escapeHtml(href)}" class="inline-flex ${className}" aria-label="Lihat profil ${escapeHtml(user?.name || 'pengguna')}">${avatar(user, rest)}</a>`;
}

export function userName(user) {
    return escapeHtml(user?.name || 'Anggota Aura');
}

export function userHandle(user) {
    return `@${escapeHtml(handleOf(user))}`;
}
