import { data } from '../../core/data';
import { getActivityItems, markActivitySeen } from './activity-feed';
import { avatar } from '../../ui/avatar';
import { icon } from '../../ui/icons';
import { clampText, escapeHtml } from '../../core/format';
import { timeAgo, dayLabel } from '../../ui/time';
import { navigate } from '../../core/router';
import { emit, on } from '../../core/events';
import { updateShellBadges } from '../../layouts/shell';
import { renderBladeTemplate } from '../../core/view-templates';

export function renderActivity(container) {
    const user = data.user;
    let filter = 'all';
    let unsubscribe = null;

    const items = () => {
        const all = getActivityItems(data.posts, user);
        if (filter === 'all') return all;
        return all.filter((item) => item.type === filter);
    };

    const allItems = () => getActivityItems(data.posts, user);

    const paint = () => {
        const everything = allItems();
        const likes = everything.filter((item) => item.type === 'like').length;
        const comments = everything.filter((item) => item.type === 'comment').length;
        const entries = items();

        renderBladeTemplate(container, 'activity-index');
        container.querySelector('[data-activity-likes]').textContent = String(likes);
        container.querySelector('[data-activity-comments]').textContent = String(comments);
        container.querySelector('[data-activity-posts]').textContent = String(data.posts.filter((post) => Number(post.user_id) === Number(user.id)).length);
        container.querySelector('[data-activity-like-count]').textContent = String(likes);
        container.querySelector('[data-activity-comment-count]').textContent = String(comments);
        container.querySelector('[data-activity-total]').textContent = `${entries.length} momen`;
        container.querySelectorAll('[data-activity-filter]').forEach((button) => button.classList.toggle('is-active', button.dataset.activityFilter === filter));
        container.querySelector('[data-activity-list]').innerHTML = entries.length ? buildTimeline(entries) : emptyMarkup();

        bind();
    };

    const buildTimeline = (entries) => {
        const groups = new Map();

        entries.forEach((item) => {
            const label = dayLabel(item.at);
            if (!groups.has(label)) groups.set(label, []);
            groups.get(label).push(item);
        });

        return [...groups.entries()].map(([label, group]) => `
            <section class="mb-6 last:mb-0">
                <div class="mb-3 flex items-center gap-2 px-1">
                    <span class="text-[10px] font-bold uppercase tracking-[0.16em] text-muted/60">${escapeHtml(label)}</span>
                    <span class="h-px flex-1 bg-line/[0.07]"></span>
                </div>
                <div class="aura-card divide-y divide-line/[0.07] overflow-hidden">
                    ${group.map((item) => activityRow(item)).join('')}
                </div>
            </section>
        `).join('');
    };

    const activityRow = (item) => {
        const actor = item.actor || { name: 'Anggota Aura', id: 0 };
        const isLike = item.type === 'like';
        const text = isLike
            ? '<span class="font-semibold text-ink">menyukai ceritamu</span>'
            : '<span class="font-semibold text-ink">membalas ceritamu</span>';

        return `
            <div class="group flex items-start gap-3.5 p-4 transition hover:bg-ink/[0.018] sm:p-5">
                <div class="relative shrink-0">
                    <a href="#/profile/${actor.id}">${avatar(actor, { size: 'md' })}</a>
                    <span class="${isLike ? 'theme-badge-peach' : 'theme-badge-azure'} absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface">
                        ${icon(isLike ? 'heart' : 'comment', 'h-2.5 w-2.5', 2.2)}
                    </span>
                </div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-start justify-between gap-3">
                        <div class="min-w-0">
                            <p class="text-[12.5px] leading-relaxed text-muted">
                                <a href="#/profile/${actor.id}" class="font-semibold text-ink hover:text-iris">${escapeHtml(actor.name)}</a>
                                ${text}
                            </p>
                            <p class="mt-0.5 text-[10px] text-muted/50" title="${escapeHtml(item.at || '')}">${timeAgo(item.at)}</p>
                        </div>
                        <button type="button" data-activity-person="${actor.id}" class="icon-btn-sm shrink-0 opacity-0 transition group-hover:opacity-100" aria-label="Buka profil ${escapeHtml(actor.name)}">
                            ${icon('chevronRight', 'h-4 w-4')}
                        </button>
                    </div>

                    ${!isLike && item.comment ? `
                        <p class="mt-2 rounded-2xl rounded-tl-md border border-line/[0.08] bg-canvas/45 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink/80">
                            \u201c${escapeHtml(clampText(item.comment.content, 180))}\u201d
                        </p>
                    ` : ''}

                    <button type="button" data-activity-post="${item.post.id}" class="mt-2.5 flex w-full items-center gap-2.5 rounded-xl border border-line/[0.08] bg-canvas/30 px-3 py-2 text-left transition hover:border-iris/20 hover:bg-surface">
                        <span class="text-muted/40">${icon('quote', 'h-3.5 w-3.5')}</span>
                        <span class="min-w-0 flex-1 truncate text-[11.5px] text-muted">${escapeHtml(clampText(item.post.content, 96))}</span>
                        <span class="shrink-0 text-[10px] font-bold text-iris">Lihat</span>
                    </button>
                </div>
            </div>
        `;
    };

    const emptyMarkup = () => {
        const copy = {
            all: {
                title: 'Masih tenang di sini',
                text: 'Saat seseorang menyukai atau membalas ceritamu, momen itu akan muncul di ruang ini.',
            },
            like: {
                title: 'Belum ada suka',
                text: 'Bagikan cerita yang jujur. Suka pertama biasanya datang tanpa diduga.',
            },
            comment: {
                title: 'Belum ada balasan',
                text: 'Ajukan pertanyaan kecil di akhir ceritamu untuk mengundang percakapan.',
            },
        }[filter];

        return `
            <div class="aura-card relative overflow-hidden px-6 py-14 text-center">
                <div class="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-iris/10 blur-3xl"></div>
                <div class="relative mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-line/10 bg-surface/70 text-iris">
                    ${icon('sparkles', 'h-7 w-7')}
                </div>
                <h3 class="relative mt-5 font-display text-[27px] text-ink">${copy.title}</h3>
                <p class="relative mx-auto mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted">${copy.text}</p>
                <button type="button" data-activity-write class="btn-primary relative mt-6">${icon('edit', 'h-4 w-4')} Tulis cerita</button>
            </div>
        `;
    };

    const bind = () => {
        container.querySelectorAll('[data-activity-filter]').forEach((button) => {
            button.addEventListener('click', () => {
                filter = button.dataset.activityFilter;
                paint();
            });
        });

        container.querySelectorAll('[data-activity-person]').forEach((button) => {
            button.addEventListener('click', () => navigate(`/profile/${button.dataset.activityPerson}`));
        });

        container.querySelectorAll('[data-activity-post]').forEach((button) => {
            button.addEventListener('click', () => navigate(`/feed?post=${button.dataset.activityPost}`));
        });

        container.querySelector('[data-activity-write]')?.addEventListener('click', () => {
            navigate('/feed');
            window.setTimeout(() => emit('composer:focus', { prefill: '' }), 220);
        });
    };

    paint();
    markActivitySeen();
    window.setTimeout(() => updateShellBadges(), 80);

    unsubscribe = on('posts:changed', () => paint());

    return () => unsubscribe?.();
}
