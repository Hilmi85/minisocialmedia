import { toast } from '../../ui/toast';

export async function copyText(text, message = 'Tautan disalin') {
    try {
        await navigator.clipboard.writeText(text);
        toast.success(message);
        return true;
    } catch {
        try {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            textarea.remove();
            toast.success(message);
            return true;
        } catch {
            toast.error('Tidak bisa menyalin', 'Salin tautan secara manual dari bilah alamat.');
            return false;
        }
    }
}

export function postLink(postId) {
    return `${window.location.origin}/app#/feed?post=${postId}`;
}

export async function sharePost(post) {
    const link = postLink(post.id);
    const payload = {
        title: 'Sebuah cerita di Aura',
        text: post.content ? `${String(post.content).slice(0, 120)}…` : 'Lihat cerita ini di Aura.',
        url: link,
    };

    if (navigator.share) {
        try {
            await navigator.share(payload);
            return;
        } catch {
            /* user cancelled, fall back to copy */
        }
    }

    await copyText(link, 'Tautan cerita disalin');
}
