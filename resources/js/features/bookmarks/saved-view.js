import { data } from '../../core/data';
import { bookmarkedIds, clearBookmarks } from './bookmarks';
import { icon } from '../../ui/icons';
import { escapeHtml } from '../../core/format';
import { createPostCard } from '../posts/post-card';
import { on } from '../../core/events';
import { confirmDialog } from '../../ui/modal';
import { toast } from '../../ui/toast';
import { navigate } from '../../core/router';
import { renderBladeTemplate } from '../../core/view-templates';

export function renderSaved(container) {
    let query = '';
    let cards = [];
    const cleanups = [];

    const savedPosts = () => {
        const ids = bookmarkedIds();
        return ids
            .map((id) => data.posts.find((post) => Number(post.id) === Number(id)))
            .filter(Boolean)
            .reverse()
            .filter((post) => !query || String(post.content).toLowerCase().includes(query.toLowerCase()));
    };

    const paint = () => {
        destroyCards();

        const allSaved = bookmarkedIds().length;
        const posts = savedPosts();

        renderBladeTemplate(container, 'bookmarks-index');
        container.querySelector('[data-saved-count]').textContent = allSaved + ' tersimpan';
        container.querySelector('[data-saved-clear]').classList.toggle('hidden', allSaved === 0);
        const searchWrap = container.querySelector('[data-saved-search-wrap]');
        searchWrap.classList.toggle('hidden', allSaved === 0);
        searchWrap.classList.toggle('flex', allSaved > 0);
        const search = container.querySelector('[data-saved-search]');
        search.value = query;

        bind();
        paintList();
    };

    const paintList = () => {
        destroyCards();
        const host = container.querySelector('[data-saved-list]');
        if (!host) return;

        const posts = savedPosts();

        if (!posts.length) {
            host.innerHTML = `
                <div class="aura-card relative overflow-hidden px-6 py-14 text-center">
                    <div class="pointer-events-none absolute -bottom-20 -right-16 h-52 w-52 rounded-full bg-iris/10 blur-3xl"></div>
                    <div class="relative mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-line/10 bg-surface/70 text-iris">
                        ${icon('bookmark', 'h-7 w-7')}
                    </div>
                    <h3 class="relative mt-5 font-display text-[28px] text-ink">${query ? 'Tidak ada yang cocok' : 'Belum ada yang kamu simpan'}</h3>
                    <p class="relative mx-auto mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted">
                        ${query
                            ? 'Coba kata kunci lain untuk menemukan cerita di koleksimu.'
                            : 'Ketika menemukan cerita yang ingin kamu kembali lagi, tekan ikon penanda. Cerita itu akan menunggu di sini.'}
                    </p>
                    <a href="#/explore" class="btn-primary relative mt-6">${icon('compass', 'h-4 w-4')} Jelajahi cerita</a>
                </div>
            `;
            return;
        }

        posts.forEach((post, index) => {
            const card = createPostCard(post, { animate: index < 4 });
            cards.push(card);
            host.appendChild(card);
        });
    };

    const destroyCards = () => {
        cards.forEach((card) => card.destroy?.());
        cards = [];
    };

    const bind = () => {
        const search = container.querySelector('[data-saved-search]');
        let timer;

        search?.addEventListener('input', () => {
            window.clearTimeout(timer);
            timer = window.setTimeout(() => {
                query = search.value;
                paintList();
            }, 180);
        });

        container.querySelector('[data-saved-clear]')?.addEventListener('click', () => {
            confirmDialog({
                title: 'Bersihkan semua simpanan?',
                message: 'Cerita tetap ada di Aura, hanya daftar simpananmu yang dikosongkan.',
                confirmLabel: 'Bersihkan',
                danger: true,
                onConfirm: () => {
                    clearBookmarks();
                    query = '';
                    paint();
                    toast.success('Simpanan dibersihkan', 'Ruangmu terasa lebih ringan.');
                },
            });
        });
    };

    paint();

    cleanups.push(on('bookmarks:changed', () => paint()));
    cleanups.push(on('posts:changed', () => paint()));

    return () => {
        cleanups.forEach((unsubscribe) => unsubscribe());
        destroyCards();
    };
}
