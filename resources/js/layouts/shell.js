import { avatar } from '../ui/avatar';
import { navigate, parseRoute } from '../core/router';
import { on } from '../core/events';
import { data } from '../core/data';
import { api } from '../core/api';
import { clearSession } from '../core/session';
import { bindThemeToggle } from '../ui/theme';
import { openCommandPalette } from '../features/search/command-palette';
import { unseenActivityCount } from '../features/activity/activity-feed';
import { bookmarkedCount } from '../features/bookmarks/bookmarks';
import { unreadConversationCount } from '../features/messages/read-state';
import { handleOf, shortcutLabel } from '../core/format';
import { openPostComposer } from '../features/feed/composer';

let shellEventsBound = false;

export function renderShell() {
    const sidebar = document.getElementById('sidebar');
    const header = document.getElementById('mobile-header');
    const bottomNav = document.getElementById('mobile-nav');
    const user = data.user;

    if (!user || !sidebar || !header || !bottomNav) return;

    const demoExitBanner = document.querySelector('[data-demo-exit-banner]');
    if (demoExitBanner) {
        const isDemoUser = String(user.email || '').trim().toLowerCase() === 'demo@aura.app';
        demoExitBanner.classList.toggle('hidden', !isDemoUser);
    }

    sidebar.querySelector('[data-shell-desktop-avatar]').innerHTML = avatar(user, { size: 'sm', online: true });
    header.querySelector('[data-shell-mobile-avatar]').innerHTML = avatar(user, { size: 'sm' });
    sidebar.querySelector('[data-shell-name]').textContent = user.name || 'Anggota Aura';
    sidebar.querySelector('[data-shell-handle]').textContent = `@${handleOf(user)}`;
    sidebar.querySelector('[data-search-shortcut]').textContent = shortcutLabel();

    if (!shellEventsBound) {
        bindShellEvents();
        shellEventsBound = true;
    }

    setActiveRoute(parseRoute());
    updateShellBadges();
}
function bindShellEvents() {
    document.querySelectorAll('[data-mobile-menu-action]').forEach((action) => {
        action.addEventListener('click', () => {
            const menu = action.closest('[data-mobile-actions]');
            if (menu) menu.open = false;
        });
    });

    document.addEventListener('click', (event) => {
        document.querySelectorAll('[data-mobile-actions][open]').forEach((menu) => {
            if (!menu.contains(event.target)) menu.open = false;
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        document.querySelectorAll('[data-mobile-actions][open]').forEach((menu) => {
            menu.open = false;
        });
    });

    document.querySelectorAll('[data-open-composer]').forEach((button) => {
        button.addEventListener('click', () => openComposer());
    });

    document.querySelectorAll('[data-open-search]').forEach((button) => {
        button.addEventListener('click', () => openCommandPalette());
    });

    document.querySelectorAll('[data-mobile-activity]').forEach((button) => {
        button.addEventListener('click', () => navigate('/activity'));
    });

    document.querySelectorAll('[data-go-profile]').forEach((button) => {
        button.addEventListener('click', () => navigate(`/profile/${data.user?.id || ''}`));
    });

    document.querySelectorAll('[data-logout]').forEach((button) => {
        button.addEventListener('click', async () => {
            button.disabled = true;

            try {
                await Promise.race([
                    api.auth.logout(),
                    new Promise((resolve) => window.setTimeout(resolve, 1200)),
                ]);
            } catch {
                /* local sign-out still works if the API is unavailable */
            }

            clearSession();
            window.location.replace(document.body.dataset.loginUrl || '/login');
        });
    });

    bindThemeToggle(document);
}

export function setActiveRoute(route = parseRoute()) {
    const activeName = route.name;

    document.querySelectorAll('[data-nav-name]').forEach((link) => {
        const active = link.dataset.navName === activeName;
        link.classList.toggle('is-active', active);

        if (active) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

export function updateShellBadges() {
    const user = data.user;
    if (!user) return;

    const pendingMessages = unreadConversationCount(data.conversations, user.id);

    const unseen = unseenActivityCount(data.posts, user);
    const saved = bookmarkedCount();

    const messageBadge = document.querySelector('[data-message-badge]');
    if (messageBadge) {
        messageBadge.textContent = pendingMessages > 9 ? '9+' : String(pendingMessages);
        messageBadge.classList.toggle('hidden', pendingMessages === 0);
    }

    const mobileMessageBadge = document.querySelector('[data-message-badge-mobile]');
    if (mobileMessageBadge) {
        mobileMessageBadge.textContent = pendingMessages > 9 ? '9+' : String(pendingMessages);
        mobileMessageBadge.classList.toggle('hidden', pendingMessages === 0);
    }

    document.querySelectorAll('[data-activity-dot], [data-activity-dot-mobile]').forEach((dot) => {
        dot.classList.toggle('hidden', unseen === 0);
    });

    const savedBadge = document.querySelector('[data-saved-badge]');
    if (savedBadge) {
        savedBadge.textContent = saved ? String(saved) : '';
        savedBadge.classList.toggle('hidden', saved === 0);
    }

    const mobileSavedBadge = document.querySelector('[data-saved-badge-mobile]');
    if (mobileSavedBadge) {
        mobileSavedBadge.textContent = saved > 9 ? '9+' : String(saved);
        mobileSavedBadge.classList.toggle('hidden', saved === 0);
    }
}

export function openComposer(prefill = '') {
    return openPostComposer(prefill);
}

on('composer:focus', (payload = {}) => openPostComposer(payload.prefill || ''));
on('conversations:changed', updateShellBadges);
on('posts:changed', updateShellBadges);
on('bookmarks:changed', updateShellBadges);
on('route:changed', (route) => setActiveRoute(route));
on('user:changed', () => {
    renderShell();
});
