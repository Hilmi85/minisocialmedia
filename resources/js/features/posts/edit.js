import { openModal } from '../../ui/modal';
import { toast } from '../../ui/toast';
import { safeImageUrl } from '../../core/format';
import { icon } from '../../ui/icons';
import { updatePost } from './update';
import { bladeTemplateHtml } from '../../core/view-templates';

export function openPostEditor(post, options = {}) {
    const { onSaved } = options;
    let previewUrl = safeImageUrl(post.image_url || '');

    const content = bladeTemplateHtml('posts-edit');

    const modal = openModal({
        title: 'Sunting cerita',
        eyebrow: 'Postingan',
        description: 'Perhalus kata-katamu, atau ganti gambar dengan yang lebih pas.',
        content,
        size: 'max-w-xl',
        actions: [
            { label: 'Batal', variant: 'ghost' },
            {
                label: 'Simpan perubahan',
                variant: 'primary',
                onClick: async (close) => {
                    const form = modal.element.querySelector('[data-edit-form]');
                    const textarea = form.querySelector('[name="content"]');
                    const imageInput = form.querySelector('[name="image_url"]');
                    const errorLabel = form.querySelector('[data-edit-error]');
                    const contentValue = textarea.value.trim();
                    const imageValue = imageInput.value.trim();

                    const showError = (message, field) => {
                        errorLabel.textContent = message;
                        errorLabel.classList.remove('hidden');
                        if (field) {
                            field.classList.add('input-error');
                            field.focus();
                        }
                    };

                    form.querySelectorAll('.input-error').forEach((input) => input.classList.remove('input-error'));
                    errorLabel.classList.add('hidden');

                    if (!contentValue) {
                        showError('Cerita tidak boleh kosong.', textarea);
                        return;
                    }

                    if (imageValue && !safeImageUrl(imageValue)) {
                        showError('Tautan gambar tidak valid. Gunakan alamat http atau https.', imageInput);
                        return;
                    }

                    try {
                        const updated = await updatePost(post, {
                            content: contentValue,
                            image_url: imageValue || null,
                        });

                        onSaved?.(updated);
                        toast.success('Cerita diperbarui', 'Perubahanmu sudah tersimpan.');
                        close();
                    } catch (error) {
                        showError(error.message || 'Belum bisa menyimpan perubahan.');
                        toast.error('Belum tersimpan', error.message);
                    }
                },
            },
        ],
        onMount: (backdrop) => {
            const form = backdrop.querySelector('[data-edit-form]');
            const textarea = form.querySelector('[name="content"]');
            const imageInput = form.querySelector('[name="image_url"]');
            const counter = form.querySelector('[data-edit-counter]');
            const preview = form.querySelector('[data-edit-preview]');
            const previewImage = preview.querySelector('img');

            textarea.value = post.content || '';
            imageInput.value = post.image_url || '';

            const paintCounter = () => {
                const length = textarea.value.length;
                counter.textContent = `${length}/255`;
                counter.classList.toggle('text-coral', length > 230);
            };

            const paintPreview = () => {
                const url = safeImageUrl(imageInput.value.trim());
                previewUrl = url;

                if (url) {
                    previewImage.src = url;
                    preview.classList.remove('hidden');
                } else {
                    preview.classList.add('hidden');
                    previewImage.removeAttribute('src');
                }
            };

            textarea.addEventListener('input', paintCounter);
            imageInput.addEventListener('input', paintPreview);
            paintCounter();
            paintPreview();

            if (previewUrl) {
                previewImage.addEventListener('error', () => preview.classList.add('hidden'));
            }

            window.setTimeout(() => {
                textarea.focus();
                textarea.setSelectionRange(textarea.value.length, textarea.value.length);
            }, 80);
        },
    });

    return modal;
}
