import { api } from '../../core/api';
import { removePost } from '../../core/data';
import { confirmDialog } from '../../ui/modal';
import { toast } from '../../ui/toast';
import { bladeTemplateHtml } from '../../core/view-templates';

/**
 * Ask for confirmation, remove the story from the API and the feed.
 */
export function confirmPostDelete(post, { element = null, onDeleted = null } = {}) {
    return confirmDialog({
        title: 'Hapus cerita ini?',
        message: bladeTemplateHtml('posts-delete'),
        confirmLabel: 'Hapus cerita',
        danger: true,
        onConfirm: async () => {
            try {
                await api.posts.remove(post.id);

                if (element) {
                    element.style.transition = 'all .3s ease';
                    element.style.opacity = '0';
                    element.style.transform = 'scale(.97)';
                }

                window.setTimeout(() => {
                    element?.remove();
                    onDeleted?.(post);
                    removePost(post.id);
                }, 300);

                toast.success('Cerita dihapus', 'Ruangmu kini terasa lebih ringan.');
            } catch (error) {
                toast.error('Belum bisa dihapus', error.message);
            }
        },
    });
}
