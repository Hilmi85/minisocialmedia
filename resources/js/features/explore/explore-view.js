import { data } from '../../core/data';
import { avatar, userHandle } from '../../ui/avatar';
import { icon } from '../../ui/icons';
import { escapeHtml, extractHashtags, formatCount, handleOf, monthYear, shortcutLabel } from '../../core/format';
import { createPostCard } from '../posts/post-card';
import { isFollowing, toggleFollowing } from '../follow/follow';
import { navigate, parseRoute, replaceQuery } from '../../core/router';
import { toast } from '../../ui/toast';
import { emit } from '../../core/events';
import { renderBladeTemplate } from '../../core/view-templates';

export function renderExplore(container) {
    const route = parseRoute();
    let query = route.query.q || '';
    let tag = route.query.tag || '';
    let tab = ['all', 'posts', 'people'].includes(route.query.tab) ? route.query.tab : 'all';
    let cards = [];

    const paint = () => {
        destroyCards();

        const tags = extractHashtags(data.posts).slice(0, 8);

        renderBladeTemplate(container, 'explore-index');

        const searchInput = container.querySelector('[data-explore-search]');
        const clearButton = container.querySelector('[data-explore-clear]');
        const tagsHost = container.querySelector('[data-explore-tags]');
        const postsCount = filteredPosts().length;
        const peopleCount = filteredUsers().length;

        searchInput.value = query;
        clearButton.classList.toggle('hidden', !query);
        clearButton.classList.toggle('inline-flex', Boolean(query));
        container.querySelector('[data-explore-shortcut]').textContent = shortcutLabel();
        container.querySelector('[data-explore-post-count]').textContent = String(postsCount);
        container.querySelector('[data-explore-people-count]').textContent = String(peopleCount);
        container.querySelectorAll('[data-explore-tab]').forEach((button) => {
            button.classList.toggle('is-active', button.dataset.exploreTab === tab);
        });
        container.querySelector('[data-explore-summary]').textContent = query || tag
            ? `Hasil untuk ${tag ? `#${tag}` : ''}${query ? `${tag ? ' · ' : ''}“${query}”` : ''}`
            : 'Menampilkan seluruh ruang';

        tagsHost.innerHTML = tags.length ? `
            <span class="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted/60">${icon('zap', 'h-3.5 w-3.5 text-gold')} Hangat</span>
            ${tags.map(({ tag: item, count }) => `
                <button type="button" data-explore-tag="${escapeHtml(item)}" class="chip shrink-0 ${tag === item ? 'chip-active' : ''}">
                    <span class="${tag === item ? '' : 'text-iris'}">#</span>${escapeHtml(item)}
                    <span class="text-[9.5px] ${tag === item ? 'text-canvas/60' : 'text-muted/55'}">${count}</span>
                </button>
            `).join('')}
            ${tag ? `<button type="button" data-clear-tag class="chip shrink-0 !border-coral/25 !text-coral">${icon('close', 'h-3 w-3')} Hapus filter</button>` : ''}
        ` : `
            <div class="flex items-center gap-3 rounded-2xl border border-dashed border-line/15 px-4 py-3 text-[11.5px] text-muted">
                ${icon('hash', 'h-4 w-4 text-muted/50')}
                <span>Belum ada tagar yang tumbuh. Tulis cerita dengan <span class="font-semibold text-ink">#topik</span> untuk memulainya.</span>
            </div>
        `;
        bind();
        paintResults();
    };

    const filteredPosts = () => {
        const term = query.trim().toLowerCase().replace(/^#/, '');
        const tagTerm = (tag || '').toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        return data.posts.filter((post) => {
            const content = String(post.content || '').toLowerCase();
            const author = String(post.user?.name || '').toLowerCase();
            const matchesQuery = !term || content.includes(term) || author.includes(term);
            const matchesTag = !tagTerm || new RegExp(`#${tagTerm}(?![\\p{L}\\p{N}_])`, 'iu').test(post.content || '');
            return matchesQuery && matchesTag;
        });
    };

    const filteredUsers = () => {
        const term = query.trim().toLowerCase().replace(/^[#@]/, '');
        if (!term) return data.users;
        return data.users.filter((user) =>
            `${user.name} ${user.email}`.toLowerCase().includes(term)
        );
    };

    const paintResults = () => {
        destroyCards();

        const host = container.querySelector('[data-explore-results]');
        if (!host) return;

        const posts = filteredPosts();
        const people = filteredUsers();
        const showPeople = tab === 'all' || tab === 'people';
        const showPosts = tab === 'all' || tab === 'posts';

        const peopleMarkup = showPeople && people.length ? `
            <section>
                <div class="mb-3 flex items-center justify-between px-1">
                    <h2 class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-muted">
                        ${icon('users', 'h-3.5 w-3.5 text-iris')} Orang untuk dikenal
                    </h2>
                    <span class="text-[10px] text-muted/50">${people.length} orang</span>
                </div>
                <div class="grid gap-3 sm:grid-cols-2">
                    ${people.slice(0, tab === 'people' ? 20 : 4).map((user) => personCard(user)).join('')}
                </div>
            </section>
        ` : '';

        const postsMarkup = showPosts && posts.length ? `
            <section>
                <div class="mb-3 flex items-center justify-between px-1">
                    <h2 class="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-muted">
                        ${icon('sparkles', 'h-3.5 w-3.5 text-coral')} Cerita untuk dibaca
                    </h2>
                    <span class="text-[10px] text-muted/50">${posts.length} cerita</span>
                </div>
                <div data-explore-post-list class="space-y-4"></div>
            </section>
        ` : '';

        if (!peopleMarkup && !postsMarkup) {
            host.innerHTML = `
                <div class="aura-card relative overflow-hidden px-6 py-14 text-center">
                    <div class="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-iris/10 blur-3xl"></div>
                    <div class="relative mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-line/10 bg-surface/70 text-muted/60">
                        ${icon('compass', 'h-7 w-7')}
                    </div>
                    <h3 class="relative mt-5 font-display text-[28px] text-ink">Belum ada yang cocok</h3>
                    <p class="relative mx-auto mt-2 max-w-sm text-[12.5px] leading-relaxed text-muted">
                        Coba kata yang lebih luas, atau jadilah yang pertama menulis tentang ini.
                    </p>
                    <button type="button" data-explore-create class="btn-primary relative mt-6">
                        ${icon('edit', 'h-4 w-4')} Mulai cerita ini
                    </button>
                </div>
            `;
            host.querySelector('[data-explore-create]')?.addEventListener('click', () => {
                const prefill = tag ? `#${tag} ` : (query ? `${query} ` : '');
                navigate('/feed');
                window.setTimeout(() => emit('composer:focus', { prefill }), 220);
            });
            return;
        }

        host.innerHTML = `
            <div class="space-y-7">
                ${tab === 'all' ? postsMarkup : ''}
                ${tab === 'all' ? peopleMarkup : ''}
                ${tab === 'people' ? peopleMarkup : ''}
                ${tab === 'posts' ? postsMarkup : ''}
            </div>
        `;

        const postList = host.querySelector('[data-explore-post-list]');
        if (postList) {
            posts.forEach((post, index) => {
                const card = createPostCard(post, { animate: index < 4 });
                cards.push(card);
                postList.appendChild(card);
            });
        }

        host.querySelectorAll('[data-explore-follow]').forEach((button) => {
            button.addEventListener('click', () => {
                const following = toggleFollowing(button.dataset.exploreFollow);
                toast.success(following ? 'Mulai mengikuti' : 'Berhenti mengikuti');
                paintResults();
            });
        });

        host.querySelectorAll('[data-explore-message]').forEach((button) => {
            button.addEventListener('click', () => navigate(`/messages/${button.dataset.exploreMessage}`));
        });
    };

    const personCard = (user) => {
        const following = isFollowing(user.id);

        return `
            <div class="aura-card aura-card-interactive group p-4">
                <div class="flex items-start gap-3">
                    <a href="#/profile/${user.id}" class="shrink-0">${avatar(user, { size: 'lg' })}</a>
                    <div class="min-w-0 flex-1">
                        <a href="#/profile/${user.id}" class="block truncate text-[13.5px] font-bold text-ink transition hover:text-iris">${escapeHtml(user.name)}</a>
                        <p class="truncate text-[10.5px] text-muted">@${escapeHtml(handleOf(user))}</p>
                        <p class="mt-1 flex items-center gap-1 text-[10px] text-muted/60">
                            ${icon('calendar', 'h-3 w-3')} ${escapeHtml(monthYear(user.created_at).toLowerCase())}
                        </p>
                    </div>
                </div>
                <p class="mt-3 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
                    ${user.posts_count ? `${formatCount(user.posts_count)} cerita dibagikan dengan tenang.` : 'Baru saja bergabung di Aura.'}
                </p>
                <div class="mt-3.5 flex items-center gap-2">
                    <button type="button" data-explore-follow="${user.id}" class="flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-[11.5px] font-semibold transition ${following ? 'bg-mint/12 text-mint-deep dark:text-mint' : 'button-follow-primary'}">
                        ${icon(following ? 'check' : 'plus', 'h-3.5 w-3.5', 2.2)} ${following ? 'Mengikuti' : 'Ikuti'}
                    </button>
                    <button type="button" data-explore-message="${user.id}" class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line/10 text-muted transition hover:border-iris/25 hover:bg-iris/[0.06] hover:text-iris" aria-label="Kirim pesan">
                        ${icon('message', 'h-4 w-4')}
                    </button>
                </div>
            </div>
        `;
    };

    const destroyCards = () => {
        cards.forEach((card) => card.destroy?.());
        cards = [];
    };

    const syncUrl = () => {
        replaceQuery('/explore', {
            q: query,
            tag,
            tab: tab === 'all' ? '' : tab,
        });
    };

    const bind = () => {
        const search = container.querySelector('[data-explore-search]');
        const clear = container.querySelector('[data-explore-clear]');

        search?.addEventListener('input', () => {
            query = search.value;
            clear?.classList.toggle('hidden', !query);
            clear?.classList.toggle('inline-flex', Boolean(query));
            paintResults();
            syncUrl();
        });

        search?.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                search.value = '';
                query = '';
                clear?.classList.add('hidden');
                paintResults();
                syncUrl();
            }
        });

        clear?.addEventListener('click', () => {
            query = '';
            if (search) {
                search.value = '';
                search.focus();
            }
            clear.classList.add('hidden');
            paintResults();
            syncUrl();
        });

        container.querySelectorAll('[data-explore-tag]').forEach((button) => {
            button.addEventListener('click', () => {
                tag = tag === button.dataset.exploreTag ? '' : button.dataset.exploreTag;
                paint();
                syncUrl();
            });
        });

        container.querySelector('[data-clear-tag]')?.addEventListener('click', () => {
            tag = '';
            paint();
            syncUrl();
        });

        container.querySelectorAll('[data-explore-tab]').forEach((button) => {
            button.addEventListener('click', () => {
                tab = button.dataset.exploreTab;
                paint();
                syncUrl();
            });
        });
    };

    paint();

    return () => {
        destroyCards();
    };
}
