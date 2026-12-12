import { data, loadPosts } from '../../core/data';
import { icon } from '../../ui/icons';
import { createPeopleStrip } from './people-strip';
import { createPostCard } from '../posts/post-card.js';
import { on } from '../../core/events';
import { parseRoute } from '../../core/router';
import { toast } from '../../ui/toast';
import { renderBladeTemplate } from '../../core/view-templates';
import { bindPullToRefresh } from './pull-to-refresh';

export function renderFeed(container) {
    const route = parseRoute();
    const cleanups = [];
    let cards = [];
    let strip = null;

    renderBladeTemplate(container, 'posts-index');

    const stripHost = container.querySelector('[data-strip-host]');
    const listHost = container.querySelector('[data-feed-list]');
    const endHost = container.querySelector('[data-feed-end]');
    const countBadge = container.querySelector('[data-feed-count]');
    strip = createPeopleStrip();
    stripHost.appendChild(strip);

    const renderEmpty = () => {
        listHost.innerHTML = `
            <div class="aura-card relative overflow-hidden p-8 text-center sm:p-12">
                <div class="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-iris/15 blur-3xl"></div>
                <div class="pointer-events-none absolute -bottom-24 -right-12 h-52 w-52 rounded-full bg-coral/15 blur-3xl"></div>
                <div class="relative mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-line/10 bg-surface/80 text-iris shadow-soft">
                    ${icon('feather', 'h-7 w-7')}
                </div>
                <h3 class="relative mt-5 font-display text-[28px] leading-tight text-ink">Ruangmu siap untuk cerita pertama.</h3>
                <p class="relative mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
                    Ceritamu akan muncul di sini. Tekan tombol + untuk membagikan postingan pertamamu.
                </p>
            </div>
        `;
    };

    const renderList = () => {
        cards.forEach((card) => card.destroy?.());
        cards = [];

        const posts = [...data.posts];
        countBadge.textContent = String(posts.length);

        if (!posts.length) {
            renderEmpty();
            endHost.classList.add('hidden');
            endHost.classList.remove('flex');
            return;
        }

        listHost.innerHTML = '';

        posts.forEach((post, index) => {
            const card = createPostCard(post, {
                animate: index < 5,
                onDeleted: () => {
                    // The store emits posts:changed; list is repainted there.
                },
            });

            if (index < 5) card.style.animationDelay = `${Math.min(index * 45, 220)}ms`;

            cards.push(card);
            listHost.appendChild(card);
        });

        endHost.classList.remove('hidden');
        endHost.classList.add('flex');

        if (route.query.post) {
            const target = listHost.querySelector(`[data-post-id="${route.query.post}"]`);
            if (target) {
                target.classList.add('ring-2', 'ring-iris/35', 'ring-offset-2', 'ring-offset-canvas');
                window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 260);
                window.setTimeout(() => {
                    target.classList.remove('ring-2', 'ring-iris/35', 'ring-offset-2', 'ring-offset-canvas');
                }, 3200);
            }
        }
    };

    cleanups.push(bindPullToRefresh(container, {
        onRefresh: loadPosts,
        onError: (error) => toast.error('Belum bisa memperbarui cerita', error.message),
    }));

    const repaintStrip = () => {
        strip?.remove();
        strip = createPeopleStrip();
        stripHost.appendChild(strip);
    };

    cleanups.push(on('posts:changed', renderList));
    cleanups.push(on('users:changed', repaintStrip));
    cleanups.push(on('following:changed', repaintStrip));

    renderList();

    return () => {
        cleanups.forEach((unsubscribe) => unsubscribe());
        cards.forEach((card) => card.destroy?.());
        strip?.remove();
    };
}
