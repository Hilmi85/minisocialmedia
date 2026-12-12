import './bootstrap';

import { getToken, clearSession, setStoredUser } from './core/session';
import { api } from './core/api';
import { data, hydrate, setUser } from './core/data';
import { initTheme } from './ui/theme';
import { renderShell, setActiveRoute, updateShellBadges } from './layouts/shell';
import { renderRightRail } from './layouts/right-rail';
import { startRouter } from './core/router';
import { openCommandPalette } from './features/search/command-palette';
import { feedSkeleton } from './ui/skeleton';
import { icon } from './ui/icons';
import { toast } from './ui/toast';
import { renderPostsIndex } from './features/posts/index.js';
import { renderExplore } from './features/explore/explore-view';
import { renderMessages } from './features/messages/messages-view';
import { renderActivity } from './features/activity/activity-view';
import { renderSaved } from './features/bookmarks/saved-view';
import { renderProfile } from './features/profile/profile-view';

initTheme();

const view = document.getElementById('view');
const splash = document.getElementById('boot-splash');
let cleanupCurrentView = null;
let renderToken = 0;
let lastPath = null;
let redirecting = false;

const titles = {
    feed: 'Beranda',
    explore: 'Jelajah',
    messages: 'Pesan',
    activity: 'Aktivitas',
    saved: 'Disimpan',
    profile: 'Profil',
};

function redirectToAuth() {
    if (redirecting) return;
    redirecting = true;
    clearSession();
    window.location.replace(document.body.dataset.loginUrl || '/login');
}

function hideSplash() {
    if (!splash) return;

    window.setTimeout(() => {
        splash.classList.add('is-hidden');
        window.setTimeout(() => splash.remove(), 500);
    }, 220);
}

function errorView(error) {
    view.innerHTML = `
        <div class="aura-card relative overflow-hidden px-6 py-14 text-center">
            <div class="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-coral/15 blur-3xl"></div>
            <div class="relative mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-line/10 bg-surface/70 text-coral">
                ${icon('alert', 'h-7 w-7')}
            </div>
            <h2 class="relative mt-5 font-display text-3xl text-ink">Ruang ini sedang beristirahat</h2>
            <p class="relative mx-auto mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted">
                ${error?.message ? error.message : 'Ada sesuatu yang tidak berjalan semestinya. Coba muat ulang halaman ini.'}
            </p>
            <button type="button" data-retry class="btn-primary relative mt-6">${icon('refresh', 'h-4 w-4')} Coba lagi</button>
        </div>
    `;
    view.querySelector('[data-retry]')?.addEventListener('click', () => window.location.reload());
}

async function handleRoute(route) {
    if (!data.user) return;

    const token = ++renderToken;

    if (typeof cleanupCurrentView === 'function') {
        try {
            cleanupCurrentView();
        } catch (error) {
            console.warn('[aura] cleanup failed', error);
        }
    }
    cleanupCurrentView = null;

    document.title = `${titles[route.name] || 'Beranda'} · Aura`;
    setActiveRoute(route);

    if (lastPath !== null && lastPath !== route.path) {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }
    lastPath = route.path;

    let result = null;

    try {
        switch (route.name) {
            case 'feed':
                result = renderPostsIndex(view);
                break;
            case 'explore':
                result = renderExplore(view);
                break;
            case 'messages':
                result = await renderMessages(view);
                break;
            case 'activity':
                result = renderActivity(view);
                break;
            case 'saved':
                result = renderSaved(view);
                break;
            case 'profile':
                result = await renderProfile(view);
                break;
            default:
                result = renderPostsIndex(view);
        }

        if (token !== renderToken) {
            // A newer navigation already took over.
            if (typeof result === 'function') result();
            return;
        }

        cleanupCurrentView = typeof result === 'function' ? result : null;
        updateShellBadges();
    } catch (error) {
        console.error('[aura] route render failed', error);
        errorView(error);
        toast.error('Halaman gagal dimuat', 'Coba muat ulang jika masalah berlanjut.');
    }
}

async function boot() {
    if (!getToken()) {
        redirectToAuth();
        return;
    }

    document.addEventListener('aura:unauthorized', redirectToAuth);

    try {
        const response = await api.auth.me();
        const user = response?.data;

        if (!user) throw new Error('Sesi tidak valid.');

        setUser(user);
        setStoredUser(user);
    } catch {
        redirectToAuth();
        return;
    }

    renderShell();
    renderRightRail();
    view.innerHTML = `<div class="space-y-4">${feedSkeleton(2)}</div>`;

    await hydrate();

    renderShell();
    renderRightRail();
    updateShellBadges();

    startRouter(handleRoute);
    hideSplash();
}

// Open the search palette from anywhere.
document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openCommandPalette();
    }
});

boot();
