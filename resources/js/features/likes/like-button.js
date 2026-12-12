import { icon } from '../../ui/icons';
import { api } from '../../core/api';
import { toast } from '../../ui/toast';
import { formatCount } from '../../core/format';
import { bladeTemplateHtml } from '../../core/view-templates';

function myLike(post, user) {
    return (post.likes || []).find((like) => Number(like.user_id) === Number(user?.id)) || null;
}

export function createLikeButton(post, user, onChange, options = {}) {
    const { showCount = true } = options;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'group inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[12.5px] font-semibold text-muted transition-all duration-200 hover:bg-coral/10 hover:text-coral active:scale-95';

    let busy = false;

    const paint = () => {
        const liked = Boolean(myLike(post, user));
        const count = post.likes?.length || 0;

        button.innerHTML = bladeTemplateHtml('likes-index');
        const heart = button.querySelector('[data-heart]');
        heart.classList.toggle('text-coral', liked);
        heart.innerHTML = icon('heart', `h-[19px] w-[19px] ${liked ? 'fill-current' : ''}`, liked ? 2 : 1.8);
        const likeLabel = button.querySelector('[data-like-label]');
        likeLabel.textContent = liked ? 'Disukai' : 'Suka';
        likeLabel.classList.add('hidden', 'sm:inline');
        const countLabel = button.querySelector('[data-like-count]');
        countLabel.textContent = formatCount(count);
        countLabel.classList.toggle('hidden', !showCount || count === 0);
        countLabel.classList.toggle('text-coral', liked);
        button.setAttribute('aria-pressed', liked ? 'true' : 'false');
        button.setAttribute('aria-label', liked ? 'Batalkan suka' : 'Sukai cerita ini');
        button.classList.toggle('text-coral', liked);
    };

    const pop = () => {
        const heart = button.querySelector('[data-heart]');
        if (!heart) return;
        heart.classList.remove('animate-heart-pop');
        void heart.offsetWidth;
        heart.classList.add('animate-heart-pop');
    };

    button.addEventListener('click', async () => {
        if (busy || !user) return;
        busy = true;
        button.disabled = true;

        const existing = myLike(post, user);
        const wasLiked = Boolean(existing);

        if (wasLiked) {
            post.likes = (post.likes || []).filter((like) => Number(like.id) !== Number(existing.id));
        } else {
            post.likes = [...(post.likes || []), { id: `temp-${Date.now()}`, user_id: user.id, user }];
            pop();
        }

        paint();
        onChange?.(post);

        try {
            if (wasLiked) {
                await api.likes.remove(existing.id);
            } else {
                const response = await api.likes.create(post.id);
                const created = response?.data;
                const temp = (post.likes || []).find((like) => String(like.id).startsWith('temp-'));

                if (created && temp) {
                    post.likes = post.likes.map((like) => (like.id === temp.id ? created : like));
                }
            }
        } catch (error) {
            // Roll back optimistic state.
            if (wasLiked) {
                post.likes = [...(post.likes || []), existing];
            } else {
                post.likes = (post.likes || []).filter((like) => !String(like.id).startsWith('temp-'));
            }
            toast.error('Suka belum tersimpan', error.message);
        } finally {
            busy = false;
            button.disabled = false;
            paint();
            onChange?.(post);
        }
    });

    paint();
    return button;
}
