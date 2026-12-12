import { icon } from '../../ui/icons';
import { avatar } from '../../ui/avatar';
import { escapeHtml, extractHashtags, handleOf } from '../../core/format';
import { data } from '../../core/data';
import { navigate } from '../../core/router';
import { timeAgo } from '../../ui/time';
import { bladeTemplateHtml } from '../../core/view-templates';

let activeOverlay = null;

export function openCommandPalette() {
    if (activeOverlay) return activeOverlay.close;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = bladeTemplateHtml('search-index');
    const overlay = wrapper.firstElementChild;
    overlay.querySelector('[data-palette-count]').textContent = `${data.posts.length} cerita · ${data.users.length} orang`;

    const input = overlay.querySelector('[data-palette-input]');
    const results = overlay.querySelector('[data-palette-results]');

    const close = () => {
        overlay.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKeyDown);
        activeOverlay = null;
    };

    const openItem = (button) => {
        const target = button.dataset.paletteTarget;
        if (!target) return;
        close();
        navigate(target);
    };

    const renderResults = (query = '') => {
        const term = query.trim().toLowerCase();
        const users = data.users
            .filter((user) => !term || `${user.name} ${user.email}`.toLowerCase().includes(term))
            .slice(0, term ? 5 : 4);
        const posts = data.posts
            .filter((post) => !term || `${post.content} ${post.user?.name || ''}`.toLowerCase().includes(term))
            .slice(0, term ? 4 : 3);
        const tags = extractHashtags(data.posts)
            .filter((entry) => !term || entry.tag.includes(term))
            .slice(0, 6);

        let html = '';

        if (users.length) {
            html += `<p class="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted/60">Orang</p>`;
            html += users.map((user) => `
                <button type="button" data-palette-target="#/profile/${user.id}" class="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-ink/[0.045] data-[active=true]:bg-ink/[0.06]">
                    ${avatar(user, { size: 'sm' })}
                    <span class="min-w-0 flex-1">
                        <span class="block truncate text-[13.5px] font-semibold text-ink">${escapeHtml(user.name)}</span>
                        <span class="block truncate text-[11px] text-muted">@${escapeHtml(handleOf(user))}${user.posts_count ? ` · ${user.posts_count} cerita` : ''}</span>
                    </span>
                    ${icon('corner-down-right', 'h-4 w-4 text-muted/40')}
                </button>
            `).join('');
        }

        if (posts.length) {
            html += `<p class="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted/60">Cerita</p>`;
            html += posts.map((post) => `
                <button type="button" data-palette-target="#/feed?post=${post.id}" class="flex w-full items-start gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-ink/[0.045] data-[active=true]:bg-ink/[0.06]">
                    ${avatar(post.user, { size: 'sm' })}
                    <span class="min-w-0 flex-1">
                        <span class="block truncate text-[12.5px] font-medium leading-relaxed text-ink/85">${escapeHtml(String(post.content).slice(0, 110))}</span>
                        <span class="mt-0.5 block text-[10.5px] text-muted">${escapeHtml(post.user?.name || 'Anggota')} · ${timeAgo(post.created_at)}</span>
                    </span>
                    ${icon('corner-down-right', 'h-4 w-4 shrink-0 text-muted/40')}
                </button>
            `).join('');
        }

        if (tags.length) {
            html += `<p class="px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted/60">Tagar</p>`;
            html += `<div class="flex flex-wrap gap-2 px-2 pb-2">${tags.map(({ tag, count }) => `
                <button type="button" data-palette-target="#/explore?tag=${encodeURIComponent(tag)}" class="chip hover:border-iris/30">
                    <span class="text-iris">#</span>${escapeHtml(tag)}
                    <span class="text-[10px] text-muted/60">${count}</span>
                </button>
            `).join('')}</div>`;
        }

        if (!html) {
            html = `
                <div class="flex flex-col items-center px-6 py-14 text-center">
                    <span class="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink/[0.05] text-muted">${icon('search', 'h-5 w-5')}</span>
                    <p class="text-[14px] font-semibold text-ink">Tidak ada hasil untuk \u201c${escapeHtml(query)}\u201d</p>
                    <p class="mt-1 text-[12px] text-muted">Coba kata lain, atau mulai cerita baru dengan kata itu.</p>
                </div>
            `;
        }

        results.innerHTML = html;
        results.querySelectorAll('[data-palette-target]').forEach((button, index) => {
            if (index === 0) button.dataset.active = 'true';
            button.addEventListener('click', () => openItem(button));
        });
    };

    const visibleItems = () => [...results.querySelectorAll('[data-palette-target]')];

    const move = (direction) => {
        const items = visibleItems();
        if (!items.length) return;

        const current = items.findIndex((item) => item.dataset.active === 'true');
        const next = (current + direction + items.length) % items.length;
        items.forEach((item) => delete item.dataset.active);
        items[next].dataset.active = 'true';
        items[next].scrollIntoView({ block: 'nearest' });
    };

    function onKeyDown(event) {
        if (event.key === 'Escape') {
            close();
            return;
        }
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            move(1);
        }
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            move(-1);
        }
        if (event.key === 'Enter') {
            const active = results.querySelector('[data-palette-target][data-active="true"]');
            if (active) {
                event.preventDefault();
                openItem(active);
            }
        }
    }

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay || event.target.closest('[data-palette-close]')) close();
    });

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(overlay);
    activeOverlay = { close };

    renderResults();
    input.addEventListener('input', () => renderResults(input.value));
    window.setTimeout(() => input.focus(), 60);
}
