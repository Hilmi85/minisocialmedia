import { icon } from '../../ui/icons';
import { avatar } from '../../ui/avatar';
import { api } from '../../core/api';
import { toast } from '../../ui/toast';
import { timeAgo } from '../../ui/time';
import { escapeHtml, richText } from '../../core/format';
import { confirmDialog } from '../../ui/modal';
import { bladeTemplateHtml } from '../../core/view-templates';

export function createCommentThread(post, user, options = {}) {
    const { onCountChange, autoFocus = false } = options;
    const root = document.createElement('section');
    root.className = 'mt-4 border-t border-line/[0.08] pt-4';
    root.innerHTML = bladeTemplateHtml('comments-index');
    root.querySelector('[data-comment-avatar]').innerHTML = avatar(user, { size: 'sm', className: 'mt-0.5' });

    const list = root.querySelector('[data-comment-list]');
    const form = root.querySelector('[data-comment-form]');
    const input = root.querySelector('[data-comment-input]');
    const sendButton = root.querySelector('[data-comment-send]');

    let busy = false;

    const paint = () => {
        const comments = [...(post.comments || [])].sort((a, b) => {
            const left = new Date(String(a.created_at).replace(' ', 'T')).getTime() || 0;
            const right = new Date(String(b.created_at).replace(' ', 'T')).getTime() || 0;
            return left - right;
        });

        if (!comments.length) {
            list.innerHTML = `
                <p class="px-1 pb-1 text-[12px] italic text-muted/65">Jadilah yang pertama membalas cerita ini.</p>
            `;
            return;
        }

        list.innerHTML = comments.map((comment) => {
            const author = comment.user || { name: 'Anggota Aura', id: comment.user_id };
            const mine = Number(comment.user_id) === Number(user?.id);

            return `
                <div class="group flex items-start gap-2.5" data-comment-id="${comment.id}">
                    <a href="#/profile/${author.id}" class="mt-0.5 shrink-0">${avatar(author, { size: 'xs' })}</a>
                    <div class="min-w-0 flex-1">
                        <div class="rounded-2xl rounded-tl-md border border-line/[0.08] bg-canvas/45 px-3.5 py-2.5">
                            <div class="flex items-baseline gap-2">
                                <a href="#/profile/${author.id}" class="truncate text-[11.5px] font-bold text-ink hover:text-iris">${escapeHtml(author.name)}</a>
                                <span class="shrink-0 text-[9.5px] text-muted/55" title="${escapeHtml(comment.created_at || '')}">${timeAgo(comment.created_at)}</span>
                            </div>
                            <p class="mt-0.5 text-[12.5px] leading-relaxed text-ink/80">${richText(comment.content)}</p>
                        </div>
                    </div>
                    ${mine ? `
                        <button type="button" data-delete-comment="${comment.id}" class="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted/30 opacity-0 transition hover:bg-coral/10 hover:text-coral group-hover:opacity-100 focus-visible:opacity-100" aria-label="Hapus komentar">
                            ${icon('trash', 'h-3.5 w-3.5')}
                        </button>
                    ` : ''}
                </div>
            `;
        }).join('');
    };

    const updateSendState = () => {
        sendButton.disabled = input.value.trim().length === 0 || busy;
    };

    input.addEventListener('input', updateSendState);

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const content = input.value.trim();

        if (!content || busy) return;
        if (content.length > 255) {
            toast.error('Komentar terlalu panjang', 'Maksimal 255 karakter.');
            return;
        }

        busy = true;
        updateSendState();
        sendButton.innerHTML = '<span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-canvas/40 border-t-canvas"></span>';

        try {
            const response = await api.comments.create({ post_id: post.id, content });
            const created = response?.data ?? {
                id: `temp-${Date.now()}`,
                post_id: post.id,
                user_id: user.id,
                user,
                content,
                created_at: new Date().toISOString(),
            };

            if (!created.user) created.user = user;
            post.comments = [...(post.comments || []), created];
            input.value = '';
            paint();
            onCountChange?.(post.comments.length);
            updateSendState();

            if (!autoFocus) input.focus();
        } catch (error) {
            toast.error('Balasan belum terkirim', error.message);
        } finally {
            busy = false;
            sendButton.innerHTML = icon('send', 'h-3.5 w-3.5');
            updateSendState();
        }
    });

    list.addEventListener('click', (event) => {
        const button = event.target.closest('[data-delete-comment]');
        if (!button) return;

        confirmDialog({
            title: 'Hapus balasan ini?',
            message: bladeTemplateHtml('comments-delete'),
            confirmLabel: 'Hapus balasan',
            danger: true,
            onConfirm: async () => {
                try {
                    await api.comments.remove(button.dataset.deleteComment);
                    post.comments = (post.comments || []).filter(
                        (comment) => Number(comment.id) !== Number(button.dataset.deleteComment)
                    );
                    paint();
                    onCountChange?.(post.comments.length);
                    toast.success('Balasan dihapus');
                } catch (error) {
                    toast.error('Belum bisa dihapus', error.message);
                }
            },
        });
    });

    paint();
    updateSendState();

    if (autoFocus) {
        window.setTimeout(() => input.focus({ preventScroll: true }), 120);
    }

    root.focusInput = () => input.focus({ preventScroll: true });
    root.refresh = paint;

    return root;
}
