import { data } from '../core/data';
import { avatar, userHandle } from '../ui/avatar';
import { icon } from '../ui/icons';
import { escapeHtml, extractHashtags, handleOf, monthYear } from '../core/format';
import { navigate } from '../core/router';
import { emit, on } from '../core/events';
import { isFollowing, toggleFollowing } from '../features/follow/follow';
import { toast } from '../ui/toast';
import { navigate as go } from '../core/router';
import { renderBladeTemplate } from '../core/view-templates';

const fallbackPrompts = [
    'Apa hal kecil yang membuat harimu lebih baik hari ini?',
    'Cerita apa yang ingin kamu tulis tapi belum sempat?',
    'Sebutkan satu lagu yang sedang kamu ulang belakangan ini.',
];

function statsFor(user) {
    const posts = data.posts.filter((post) => Number(post.user_id) === Number(user.id));
    const likes = posts.reduce((total, post) => total + (post.likes?.length || 0), 0);
    const comments = posts.reduce((total, post) => total + (post.comments?.length || 0), 0);

    return { posts: posts.length, likes, comments };
}

function renderProfileCard(user) {
    const stats = statsFor(user);

    return `
        <section class="aura-card overflow-hidden">
            <div class="relative h-[86px] overflow-hidden bg-gradient-to-br from-iris/80 via-iris/60 to-coral/70">
                <div class="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/15 blur-xl"></div>
                <div class="absolute -bottom-8 left-10 h-20 w-20 rounded-full bg-gold/30 blur-xl"></div>
                <div class="absolute right-10 top-5 h-10 w-10 rounded-xl border border-white/30 bg-white/10 backdrop-blur"></div>
            </div>
            <div class="relative px-5 pb-5">
                <div class="-mt-8 flex items-end justify-between">
                    <div class="rounded-full border-4 border-surface bg-surface">
                        ${avatar(user, { size: 'lg', ring: false })}
                    </div>
                    <a href="#/profile/${user.id}" class="chip !border-iris/20 !bg-iris/[0.08] !text-iris">Lihat profil</a>
                </div>
                <div class="mt-3">
                    <h3 class="truncate text-[15px] font-bold text-ink">${escapeHtml(user.name)}</h3>
                    <p class="text-[11.5px] text-muted">${userHandle(user)} · sejak ${escapeHtml(monthYear(user.created_at).toLowerCase())}</p>
                </div>
                <div class="mt-4 grid grid-cols-3 divide-x divide-line/[0.08] rounded-2xl border border-line/10 bg-canvas/50 py-3">
                    <div class="text-center">
                        <p class="stat-number !text-[20px]">${stats.posts}</p>
                        <p class="mt-1 text-[9px] font-bold uppercase tracking-[0.1em] text-muted/70">Cerita</p>
                    </div>
                    <div class="text-center">
                        <p class="stat-number !text-[20px]">${stats.likes}</p>
                        <p class="mt-1 text-[9px] font-bold uppercase tracking-[0.1em] text-muted/70">Suka</p>
                    </div>
                    <div class="text-center">
                        <p class="stat-number !text-[20px]">${stats.comments}</p>
                        <p class="mt-1 text-[9px] font-bold uppercase tracking-[0.1em] text-muted/70">Balasan</p>
                    </div>
                </div>
                <p class="mt-3 text-center text-[10.5px] leading-relaxed text-muted/70">
                    ${stats.posts === 0 ? 'Cerita pertamamu masih menunggu untuk ditulis.' : 'Terus berbagi hal-hal yang berarti.'}
                </p>
            </div>
        </section>
    `;
}

function renderTrends() {
    const tags = extractHashtags(data.posts).slice(0, 5);

    if (tags.length) {
        return `
            <section class="aura-card p-5">
                <div class="flex items-center justify-between">
                    <h3 class="rail-card-title">Sedang ramai</h3>
                    ${icon('zap', 'h-4 w-4 text-gold')}
                </div>
                <div class="mt-3 space-y-0.5">
                    ${tags.map(({ tag, count }, index) => `
                        <a href="#/explore?tag=${encodeURIComponent(tag)}" class="rail-item group">
                            <span class="w-5 font-display text-[17px] text-muted/30">0${index + 1}</span>
                            <span class="min-w-0 flex-1">
                                <span class="block truncate text-[12.5px] font-semibold text-ink">#${escapeHtml(tag)}</span>
                                <span class="block text-[10px] text-muted">${count} cerita</span>
                            </span>
                            ${icon('chevronRight', 'h-3.5 w-3.5 text-muted/25 transition group-hover:text-iris')}
                        </a>
                    `).join('')}
                </div>
                <a href="#/explore" class="mt-3 inline-flex items-center gap-1 px-2 text-[11px] font-bold text-iris transition hover:gap-2">
                    Jelajahi semua ${icon('arrowRight', 'h-3.5 w-3.5')}
                </a>
            </section>
        `;
    }

    return `
        <section class="aura-card p-5">
            <div class="flex items-center justify-between">
                <h3 class="rail-card-title">Mulai percakapan</h3>
                ${icon('sparkles', 'h-4 w-4 text-iris')}
            </div>
            <p class="mt-1 text-[11.5px] leading-relaxed text-muted">Belum ada tagar yang ramai. Jadilah yang pertama memulai.</p>
            <div class="mt-3 space-y-1.5">
                ${fallbackPrompts.map((prompt) => `
                    <button type="button" data-rail-prompt="${escapeHtml(prompt)}" class="flex w-full items-start gap-2.5 rounded-2xl border border-line/10 bg-canvas/40 p-3 text-left text-[11.5px] leading-relaxed text-ink/75 transition hover:border-iris/25 hover:bg-surface hover:text-ink">
                        <span class="mt-0.5 text-iris">${icon('quote', 'h-3.5 w-3.5')}</span>
                        <span class="flex-1">${escapeHtml(prompt)}</span>
                    </button>
                `).join('')}
            </div>
        </section>
    `;
}

function renderSuggestions() {
    const suggestions = data.users
        .filter((user) => Number(user.id) !== Number(data.user?.id))
        .slice(0, 3);

    if (!suggestions.length) {
        return `
            <section class="aura-card p-5">
                <h3 class="rail-card-title">Kenalan baru</h3>
                <div class="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-line/15 px-4 py-6 text-center">
                    <span class="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-iris/10 text-iris">${icon('users', 'h-5 w-5')}</span>
                    <p class="text-[12px] font-semibold text-ink">Masih sepi di sini</p>
                    <p class="mt-1 text-[10.5px] leading-relaxed text-muted">Bagikan Aura ke temanmu agar percakapan mulai hidup.</p>
                </div>
            </section>
        `;
    }

    return `
        <section class="aura-card p-5">
            <div class="flex items-center justify-between">
                <h3 class="rail-card-title">Kenalan baru</h3>
                <a href="#/explore?tab=people" class="text-[10px] font-bold text-iris hover:underline">Semua</a>
            </div>
            <div class="mt-3 space-y-1">
                ${suggestions.map((user) => {
                    const following = isFollowing(user.id);
                    return `
                        <div class="rail-item group !items-start">
                            <a href="#/profile/${user.id}" class="shrink-0">${avatar(user, { size: 'sm' })}</a>
                            <div class="min-w-0 flex-1">
                                <a href="#/profile/${user.id}" class="block truncate text-[12.5px] font-semibold text-ink hover:text-iris">${escapeHtml(user.name)}</a>
                                <p class="truncate text-[10px] text-muted">@${escapeHtml(handleOf(user))}${user.posts_count ? ` · ${user.posts_count} cerita` : ''}</p>
                            </div>
                            <div class="flex items-center gap-0.5">
                                <button type="button" data-rail-follow="${user.id}" class="inline-flex h-7 w-7 items-center justify-center rounded-full transition ${following ? 'bg-mint/15 text-mint-deep dark:text-mint' : 'bg-ink/[0.055] text-muted hover:bg-iris/10 hover:text-iris'}" title="${following ? 'Berhenti mengikuti' : 'Ikuti'}">
                                    ${icon(following ? 'check' : 'plus', 'h-3.5 w-3.5')}
                                </button>
                                <button type="button" data-rail-message="${user.id}" class="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted transition hover:bg-iris/10 hover:text-iris" title="Kirim pesan">
                                    ${icon('message', 'h-3.5 w-3.5')}
                                </button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </section>
    `;
}

export function renderRightRail() {
    const host = document.getElementById('right-rail');
    if (!host || !data.user) return;

    renderBladeTemplate(host, 'right-rail');
    host.querySelector('[data-rail-profile]').innerHTML = renderProfileCard(data.user);
    host.querySelector('[data-rail-trends]').innerHTML = renderTrends();
    host.querySelector('[data-rail-suggestions]').innerHTML = renderSuggestions();

    host.querySelectorAll('[data-rail-follow]').forEach((button) => {
        button.addEventListener('click', () => {
            const following = toggleFollowing(button.dataset.railFollow);
            toast.success(following ? 'Mulai mengikuti' : 'Berhenti mengikuti');
            renderRightRail();
        });
    });

    host.querySelectorAll('[data-rail-message]').forEach((button) => {
        button.addEventListener('click', () => {
            go(`/messages/${button.dataset.railMessage}`);
        });
    });

    host.querySelectorAll('[data-rail-prompt]').forEach((button) => {
        button.addEventListener('click', () => {
            navigate('/feed');
            window.setTimeout(() => emit('composer:focus', { prefill: button.dataset.railPrompt }), 200);
        });
    });
}

on('posts:changed', () => renderRightRail());
on('users:changed', () => renderRightRail());
on('conversations:changed', () => renderRightRail());
on('following:changed', () => renderRightRail());
on('user:changed', () => renderRightRail());
