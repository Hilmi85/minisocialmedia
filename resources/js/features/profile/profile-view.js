import { data, getUser } from '../../core/data';
import { api } from '../../core/api';
import { avatar, userHandle } from '../../ui/avatar';
import { icon } from '../../ui/icons';
import { escapeHtml, formatCount, monthYear } from '../../core/format';
import { profileSkeleton } from '../../ui/skeleton';
import { createPostCard } from '../posts/post-card';
import { isFollowing, toggleFollowing } from '../follow/follow';
import { navigate, parseRoute, replaceQuery } from '../../core/router';
import { toast } from '../../ui/toast';
import { copyText } from '../share/share';
import { emit, on } from '../../core/events';
import { renderBladeTemplate } from '../../core/view-templates';

export async function renderProfile(container, ctx) {
    const route = parseRoute();
    const currentUser = data.user;
    const targetId = Number(route.params.id || currentUser?.id);
    const isSelf = targetId === Number(currentUser?.id);

    container.innerHTML = profileSkeleton();

    let profileUser = isSelf ? currentUser : getUser(targetId);

    if (!profileUser || !profileUser.created_at) {
        try {
            const response = await api.users.show(targetId);
            profileUser = response?.data ?? null;
        } catch {
            profileUser = getUser(targetId);
        }
    }

    if (!profileUser) {
        renderBladeTemplate(container, 'profile-not-found');
        return () => {};
    }

    let tab = route.query.tab === 'likes' ? 'likes' : 'posts';
    let cards = [];
    const cleanups = [];

    const postsByUser = () => data.posts.filter((post) => Number(post.user_id) === Number(profileUser.id));
    const likedPosts = () => data.posts.filter((post) =>
        (post.likes || []).some((like) => Number(like.user_id) === Number(profileUser.id))
    );

    const stats = () => {
        const posts = postsByUser();
        return {
            posts: posts.length,
            likes: posts.reduce((total, post) => total + (post.likes?.length || 0), 0),
            comments: posts.reduce((total, post) => total + (post.comments?.length || 0), 0),
        };
    };

    const paint = () => {
        const values = stats();
        const following = isFollowing(profileUser.id);

        renderBladeTemplate(container, 'profile-index');

        container.querySelector('[data-profile-initial]').textContent = String(profileUser.name).slice(0, 1).toUpperCase();
        container.querySelector('[data-profile-avatar]').innerHTML = avatar(profileUser, { size: '2xl' });
        container.querySelector('[data-profile-name]').textContent = profileUser.name;
        container.querySelector('[data-profile-you]').classList.toggle('hidden', !isSelf);
        container.querySelector('[data-profile-handle]').innerHTML = userHandle(profileUser);
        container.querySelector('[data-profile-joined]').textContent = monthYear(profileUser.created_at).toLowerCase();
        container.querySelector('[data-profile-bio]').textContent = isSelf
            ? 'Ini ruangmu. Tempat cerita kecil dan pikiran besar bertemu tanpa tekanan.'
            : `Mengamati Aura dengan tenang. ${formatCount(values.posts)} cerita telah dibagikan.`;
        container.querySelector('[data-profile-post-count]').textContent = String(values.posts);
        container.querySelector('[data-profile-like-count]').textContent = String(values.likes);
        container.querySelector('[data-profile-comment-count]').textContent = String(values.comments);
        container.querySelector('[data-profile-post-tab-count]').textContent = String(values.posts);
        container.querySelector('[data-profile-like-tab-count]').textContent = String(likedPosts().length);
        container.querySelector('[data-profile-tab-label]').textContent = isSelf ? 'Kurasi ruangmu' : 'Jejak yang ditinggalkan';

        const backButton = container.querySelector('[data-profile-back]');
        backButton.classList.toggle('hidden', isSelf);
        backButton.classList.toggle('inline-flex', !isSelf);

        const writeButton = container.querySelector('[data-profile-write]');
        const savedLink = container.querySelector('[data-profile-saved]');
        const messageButton = container.querySelector('[data-profile-message]');
        const followButton = container.querySelector('[data-profile-follow]');
        writeButton.classList.toggle('hidden', !isSelf);
        savedLink.classList.toggle('hidden', !isSelf);
        messageButton.classList.toggle('hidden', isSelf);
        followButton.classList.toggle('hidden', isSelf);
        followButton.innerHTML = `${icon(following ? 'check' : 'plus', 'h-3.5 w-3.5')} ${following ? 'Mengikuti' : 'Ikuti'}`;
        followButton.classList.toggle('!text-mint-deep', following);
        followButton.classList.toggle('dark:!text-mint', following);

        const postsTab = container.querySelector('[data-profile-tab="posts"]');
        const likesTab = container.querySelector('[data-profile-tab="likes"]');
        postsTab.classList.toggle('text-ink', tab === 'posts');
        postsTab.classList.toggle('text-muted', tab !== 'posts');
        likesTab.classList.toggle('text-ink', tab === 'likes');
        likesTab.classList.toggle('text-muted', tab !== 'likes');
        container.querySelector('[data-profile-post-indicator]').classList.toggle('hidden', tab !== 'posts');
        container.querySelector('[data-profile-like-indicator]').classList.toggle('hidden', tab !== 'likes');
        bindProfile();
        paintPosts();
    };

    const paintPosts = () => {
        cards.forEach((card) => card.destroy?.());
        cards = [];

        const host = container.querySelector('[data-profile-posts]');
        if (!host) return;

        const isLikesTab = tab === 'likes';
        const posts = isLikesTab ? likedPosts() : postsByUser();

        if (!posts.length) {
            renderBladeTemplate(host, 'profile-posts-empty');
            host.querySelector('[data-profile-empty-icon]').innerHTML = icon(isLikesTab ? 'heart' : 'feather', 'h-6 w-6');
            host.querySelector('[data-profile-empty-title]').textContent = isLikesTab
                ? 'Belum ada cerita yang disukai'
                : (isSelf ? 'Cerita pertamamu masih menunggu' : 'Belum ada cerita di sini');
            host.querySelector('[data-profile-empty-copy]').textContent = isLikesTab
                ? 'Saat menemukan cerita yang menyentuh, tekan hati. Cerita itu akan tersimpan di sini.'
                : (isSelf
                    ? 'Mulai dari satu hal kecil yang kamu pikirkan hari ini. Tidak perlu sempurna.'
                    : 'Mungkin ini saat yang tepat untuk menyapanya lewat pesan.');
            host.querySelector('[data-profile-write]').classList.toggle('hidden', !(isSelf && !isLikesTab));
            host.querySelector('[data-profile-explore]').classList.toggle('hidden', isSelf && !isLikesTab);
            host.querySelector('[data-profile-write]')?.addEventListener('click', openWrite);
            return;
        }

        posts.forEach((post, index) => {
            const card = createPostCard(post, { animate: index < 4 });
            cards.push(card);
            host.appendChild(card);
        });
    };

    const openWrite = () => {
        navigate('/feed');
        window.setTimeout(() => emit('composer:focus', { prefill: '' }), 220);
    };

    const bindProfile = () => {
        container.querySelector('[data-profile-back]')?.addEventListener('click', () => {
            if (window.history.length > 1) window.history.back();
            else navigate('/explore');
        });

        container.querySelector('[data-share-profile]')?.addEventListener('click', () => {
            copyText(`${window.location.origin}/app#/profile/${profileUser.id}`, 'Tautan profil disalin');
        });

        container.querySelectorAll('[data-profile-write]').forEach((button) => {
            button.addEventListener('click', openWrite);
        });

        container.querySelector('[data-profile-message]')?.addEventListener('click', () => {
            navigate(`/messages/${profileUser.id}`);
        });

        container.querySelector('[data-profile-follow]')?.addEventListener('click', () => {
            const following = toggleFollowing(profileUser.id);
            toast.success(following ? `Mengikuti ${profileUser.name}` : `Berhenti mengikuti ${profileUser.name}`);
            paint();
        });

        container.querySelectorAll('[data-profile-tab]').forEach((button) => {
            button.addEventListener('click', () => {
                tab = button.dataset.profileTab;
                replaceQuery(route.path.includes('/profile') ? route.path : `/profile/${profileUser.id}`, { tab: tab === 'posts' ? '' : tab });
                paint();
            });
        });
    };

    paint();

    const unsubscribe = on('posts:changed', () => {
        if (!container.querySelector('[data-profile-posts]')) return;
        paint();
    });
    cleanups.push(unsubscribe);

    return () => {
        cleanups.forEach((remove) => remove());
        cards.forEach((card) => card.destroy?.());
    };
}
