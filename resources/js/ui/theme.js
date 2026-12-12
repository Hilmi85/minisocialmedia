import { icon } from './icons';
import { emit } from '../core/events';

const KEY = 'aura.theme';

function systemTheme() {
    try {
        return typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    } catch {
        return 'light';
    }
}

export function getTheme() {
    try {
        const stored = window.localStorage.getItem(KEY);
        if (stored === 'dark' || stored === 'light') return stored;
    } catch {
        /* ignore */
    }

    return systemTheme();
}

export function applyTheme(theme = getTheme()) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = theme;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
        meta.setAttribute('content', isDark ? '#0e0f0e' : '#fffced');
    }

    try {
        localStorage.setItem(KEY, theme);
    } catch {
        /* ignore */
    }

    emit('theme:changed', theme);
    document.querySelectorAll('[data-theme-label]').forEach((label) => {
        label.textContent = isDark ? 'Mode terang' : 'Mode gelap';
    });

    return theme;
}

export function toggleTheme() {
    return applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

export function bindThemeToggle(root = document) {
    root.querySelectorAll('[data-theme-toggle]').forEach((button) => {
        const iconOnly = button.dataset.themeIconOnly === 'true';
        const paint = (theme) => {
            button.innerHTML = theme === 'dark'
                ? `${icon('sun', 'h-[18px] w-[18px]')}${iconOnly ? '' : '<span data-theme-label>Mode terang</span>'}`
                : `${icon('moon', 'h-[18px] w-[18px]')}${iconOnly ? '' : '<span data-theme-label>Mode gelap</span>'}`;
            button.setAttribute('aria-label', theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
            button.setAttribute('aria-pressed', String(theme === 'dark'));
        };

        paint(getTheme());

        if (button.dataset.bound === 'true') return;
        button.dataset.bound = 'true';
        button.addEventListener('click', () => {
            const next = toggleTheme();
            root.querySelectorAll('[data-theme-toggle]').forEach((other) => {
                const otherIconOnly = other.dataset.themeIconOnly === 'true';
                other.innerHTML = next === 'dark'
                    ? `${icon('sun', 'h-[18px] w-[18px]')}${otherIconOnly ? '' : '<span data-theme-label>Mode terang</span>'}`
                    : `${icon('moon', 'h-[18px] w-[18px]')}${otherIconOnly ? '' : '<span data-theme-label>Mode gelap</span>'}`;
                other.setAttribute('aria-label', next === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
                other.setAttribute('aria-pressed', String(next === 'dark'));
            });
        });
    });
}

export function initTheme() {
    applyTheme(getTheme());
}
