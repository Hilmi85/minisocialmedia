import { icon } from '../../ui/icons';
import { avatar } from '../../ui/avatar';
import { escapeHtml, formatCount, handleOf, richText, safeImageUrl } from '../../core/format';
import { fullTimestamp, timeAgo } from '../../ui/time';
import { createLikeButton } from '../likes/like-button';
import { createCommentThread } from '../comments/comment-thread';
import { openLightbox } from '../../ui/lightbox';
import { openModal } from '../../ui/modal';
import { toast } from '../../ui/toast';
import { openPostEditor } from './edit';
import { confirmPostDelete } from './delete';
import { copyText, postLink, sharePost } from '../share/share';
import { isBookmarked, toggleBookmark } from '../bookmarks/bookmarks';
import { data } from '../../core/data';
import { navigate } from '../../core/router';
import { off, on } from '../../core/events';
import { bladeTemplateHtml } from '../../core/view-templates';

export function createPostCard(post, options = {}) {
    const {
        animate = false,
        onDeleted = null,
        compact = false,
    } = options;

    const currentUser = data.user;
    const author = post.user || { id: post.user_id, name: 'Anggota Aura' };
    const isOwner = Number(post.user_id) === Number(currentUser?.id);
    const wrapper = document.createElement('div');
    wrapper.innerHTML = bladeTemplateHtml('posts-card').trim();
    const element = wrapper.firstElementChild;

    element.className = `post-card aura-card p-4 transition-colors duration-200 sm:p-5 ${
        options.inModal ? '' : 'hover:border-iris/20'
    } ${animate ? 'animate-fade-up' : ''} ${options.highlight ? 'ring-2 ring-iris/35 ring-offset-2 ring-offset-canvas' : ''}`;
    element.dataset.postId = post.id;
    element.querySelectorAll('[data-author-profile]').forEach((link) => { link.href = `#/profile/${author.id}`; });
    element.querySelector('[data-author-avatar]').innerHTML = avatar(author, { size: 'md' });
    element.querySelector('[data-author-name]').textContent = author.name;
    element.querySelector('[data-author-handle]').textContent = `@${handleOf(author)}`;
    const timeLink = element.querySelector('[data-post-time]');
    timeLink.href = `#/feed?post=${post.id}`;
    timeLink.textContent = timeAgo(post.created_at);
    timeLink.title = fullTimestamp(post.created_at);
    const contentHost = element.querySelector('[data-content]');
    const mediaHost = element.querySelector('[data-media]');
    const statsHost = element.querySelector('[data-stats]');
    const actionsLeft = element.querySelector('[data-actions-left]');
    const commentsHost = element.querySelector('[data-comments]');
    const menuButton = element.querySelector('[data-menu-toggle]');
    const menu = element.querySelector('[data-menu]');
    const bookmarkButton = element.querySelector('[data-bookmark]');
    menuButton.innerHTML = icon('more', 'h-5 w-5');

    let commentsOpen = false;
    let commentsThread = null;

    const paintContent = () => {
        contentHost.innerHTML = post.content ? richText(post.content) : '<span class="italic text-muted/60">Cerita ini tidak memiliki teks.</span>';
    };

    const paintMedia = () => {
        const url = safeImageUrl(post.image_url);

        if (!url) {
            mediaHost.classList.add('hidden');
            mediaHost.innerHTML = '';
            return;
        }

        mediaHost.classList.remove('hidden');
        mediaHost.innerHTML = `
            <div data-media-wrap class="group/media relative overflow-hidden rounded-2xl border border-line/[0.08] bg-gradient-to-br from-iris/15 via-coral/10 to-mint/10">
                <div data-media-fallback class="absolute inset-0 hidden items-center justify-center text-muted/50">
                    ${icon('imageOff', 'h-8 w-8')}
                </div>
                <img data-media-image src="${url}" alt="Gambar cerita dari ${escapeHtml(author.name)}" loading="lazy" class="max-h-[540px] min-h-[120px] w-full object-cover transition-transform duration-700 group-hover/media:scale-[1.015]">
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/media:opacity-100"></div>
                <button type="button" data-expand-image class="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white opacity-0 backdrop-blur transition-all duration-300 hover:bg-black/50 group-hover/media:opacity-100" aria-label="Perbesar gambar">
                    ${icon('image', 'h-4 w-4')}
                </button>
            </div>
        `;

        const image = mediaHost.querySelector('[data-media-image]');
        const fallback = mediaHost.querySelector('[data-media-fallback]');

        image.addEventListener('error', () => {
            image.classList.add('hidden');
            fallback.classList.remove('hidden');
            fallback.classList.add('flex');
        });

        mediaHost.querySelector('[data-expand-image]')?.addEventListener('click', () => {
            openLightbox(url, post.content ? String(post.content).slice(0, 160) : '');
        });

        image.addEventListener('click', () => {
            openLightbox(url, post.content ? String(post.content).slice(0, 160) : '');
        });
    };

    const openLikers = () => {
        const likers = post.likes || [];

        openModal({
            title: 'Disukai oleh',
            eyebrow: `${likers.length} orang`,
            description: 'Orang-orang yang menemukan ceritamu bermakna.',
            size: 'max-w-md',
            content: `
                <div class="max-h-[52vh] space-y-1 overflow-y-auto pr-1">
                    ${likers.map((like) => {
                        const person = like.user || { id: like.user_id, name: 'Anggota Aura' };
                        return `
                            <a href="#/profile/${person.id}" class="flex items-center gap-3 rounded-2xl px-2.5 py-2 transition hover:bg-ink/[0.04]">
                                ${avatar(person, { size: 'sm' })}
                                <div class="min-w-0 flex-1">
                                    <p class="truncate text-[12.5px] font-semibold text-ink">${escapeHtml(person.name)}</p>
                                    <p class="truncate text-[10.5px] text-muted">@${escapeHtml(handleOf(person))}</p>
                                </div>
                                <span class="text-[10px] text-muted/50">${timeAgo(like.created_at)}</span>
                            </a>
                        `;
                    }).join('')}
                </div>
            `,
        });
    };

    const paintStats = () => {
        const likes = post.likes || [];
        const comments = post.comments || [];
        const parts = [];

        if (likes.length) {
            const stack = likes.slice(0, 3).map((like) =>
                avatar(like.user || { name: 'A' }, { size: 'xs', className: '-ml-1.5 first:ml-0 ring-2 ring-surface rounded-full' })
            ).join('');

            parts.push(`
                <button type="button" data-likers class="group flex items-center gap-2 rounded-full py-0.5 pr-2 transition hover:text-ink">
                    <span class="flex items-center">${stack}</span>
                    <span class="text-[11px] font-medium text-muted group-hover:text-ink">${formatCount(likes.length)} suka</span>
                </button>
            `);
        }

        if (comments.length) {
            parts.push(`
                <button type="button" data-comments-stat class="text-[11px] font-medium text-muted transition hover:text-ink">
                    ${formatCount(comments.length)} komentar
                </button>
            `);
        }

        statsHost.classList.toggle('hidden', parts.length === 0);
        statsHost.innerHTML = parts.join('');
        statsHost.querySelector('[data-likers]')?.addEventListener('click', openLikers);
        statsHost.querySelector('[data-comments-stat]')?.addEventListener('click', () => openComments(true));
    };

    const paintBookmark = () => {
        const saved = isBookmarked(post.id);
        bookmarkButton.innerHTML = icon('bookmark', `h-[19px] w-[19px] ${saved ? 'fill-current' : ''}`, saved ? 2 : 1.8);
        bookmarkButton.classList.toggle('text-iris', saved);
        bookmarkButton.setAttribute('aria-pressed', saved ? 'true' : 'false');
        bookmarkButton.setAttribute('aria-label', saved ? 'Hapus dari simpanan' : 'Simpan cerita');
    };

    const paintActions = () => {
        actionsLeft.innerHTML = '';

        const likeButton = createLikeButton(post, currentUser, paintStats, { showCount: false });
        actionsLeft.appendChild(likeButton);

        const commentButton = document.createElement('button');
        commentButton.type = 'button';
        commentButton.className = `inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[12.5px] font-semibold transition-all duration-200 hover:bg-iris/10 hover:text-iris active:scale-95 ${commentsOpen ? 'text-iris' : 'text-muted'}`;
        commentButton.innerHTML = `${icon('comment', 'h-[19px] w-[19px]')}<span class="hidden sm:inline">Komentar</span>`;
        commentButton.setAttribute('aria-label', 'Lihat komentar');
        commentButton.setAttribute('aria-expanded', commentsOpen ? 'true' : 'false');
        commentButton.addEventListener('click', () => openComments(!commentsOpen));
        actionsLeft.appendChild(commentButton);

        const shareButton = document.createElement('button');
        shareButton.type = 'button';
        shareButton.className = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[12.5px] font-semibold text-muted transition-all duration-200 hover:bg-mint/10 hover:text-mint-deep active:scale-95 dark:hover:text-mint';
        shareButton.innerHTML = `${icon('share', 'h-[18px] w-[18px]')}<span class="hidden sm:inline">Bagikan</span>`;
        shareButton.setAttribute('aria-label', 'Bagikan cerita');
        shareButton.addEventListener('click', () => sharePost(post));
        actionsLeft.appendChild(shareButton);
    };

    function openComments(open, focus = false) {
        commentsOpen = open;

        if (open) {
            commentsHost.classList.remove('hidden');

            if (!commentsThread) {
                commentsThread = createCommentThread(post, currentUser, {
                    onCountChange: () => paintStats(),
                });
                commentsHost.appendChild(commentsThread);
            }

            if (focus) {
                window.setTimeout(() => commentsThread?.focusInput?.(), 120);
            }
        } else {
            commentsHost.classList.add('hidden');
        }

        paintActions();
    }

    const bindMenu = () => {
        const closeMenu = () => {
            menu.classList.add('hidden');
            menuButton.setAttribute('aria-expanded', 'false');
            document.removeEventListener('click', onOutside);
            document.removeEventListener('keydown', onEscape);
        };

        const onOutside = (event) => {
            if (!element.contains(event.target)) closeMenu();
        };

        const onEscape = (event) => {
            if (event.key === 'Escape') closeMenu();
        };

        const openMenu = () => {
            menu.classList.remove('hidden');
            menuButton.setAttribute('aria-expanded', 'true');
            document.addEventListener('click', onOutside);
            document.addEventListener('keydown', onEscape);
        };

        menu.innerHTML = [
            {
                action: 'profile',
                label: 'Lihat profil',
                icon: 'user',
            },
            {
                action: 'copy',
                label: 'Salin tautan',
                icon: 'copy',
            },
            ...(isOwner ? [
                { action: 'edit', label: 'Sunting cerita', icon: 'edit' },
                { action: 'delete', label: 'Hapus cerita', icon: 'trash', danger: true },
            ] : [
                { action: 'report', label: 'Laporkan cerita', icon: 'shield' },
            ]),
        ].map((item) => `
            <button type="button" data-menu-action="${item.action}" class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-medium transition ${item.danger ? 'text-coral hover:bg-coral/[0.08]' : 'text-ink/75 hover:bg-ink/[0.045] hover:text-ink'}" role="menuitem">
                ${icon(item.icon, 'h-4 w-4')} ${item.label}
            </button>
        `).join('');

        menuButton.addEventListener('click', (event) => {
            event.stopPropagation();
            if (menu.classList.contains('hidden')) openMenu();
            else closeMenu();
        });

        menu.addEventListener('click', async (event) => {
            const button = event.target.closest('[data-menu-action]');
            if (!button) return;

            const action = button.dataset.menuAction;
            closeMenu();

            if (action === 'profile') {
                navigate(`/profile/${author.id}`);
            }

            if (action === 'copy') {
                copyText(postLink(post.id), 'Tautan cerita disalin');
            }

            if (action === 'report') {
                toast.info('Laporan diterima', 'Terima kasih telah menjaga ruang ini tetap aman.');
            }

            if (action === 'edit') {
                openPostEditor(post, {
                    onSaved: (updated) => {
                        Object.assign(post, updated);
                        paintContent();
                        paintMedia();
                        paintStats();
                    },
                });
            }

            if (action === 'delete') {
                confirmPostDelete(post, { element, onDeleted });
            }
        });
    };

    bookmarkButton.addEventListener('click', () => {
        const saved = toggleBookmark(post.id);
        paintBookmark();
        toast.success(saved ? 'Disimpan' : 'Dihapus dari simpanan', saved ? 'Kamu dapat membukanya lagi di menu Disimpan.' : '');
    });

    paintContent();
    paintMedia();
    paintStats();
    paintActions();
    paintBookmark();
    bindMenu();

    const offBookmarks = on('bookmarks:changed', paintBookmark);
    element.destroy = () => offBookmarks();

    return element;
}
