import { avatar } from '../../ui/avatar';
import { icon } from '../../ui/icons';
import { data, upsertPost } from '../../core/data';
import { api } from '../../core/api';
import { toast } from '../../ui/toast';
import { safeImageUrl } from '../../core/format';
import { bladeTemplateHtml } from '../../core/view-templates';
import { openModal } from '../../ui/modal';

export function createComposer(options = {}) {
    const { onCreated = null, prefill = '' } = options;
    const user = data.user;
    const element = document.createElement('section');
    element.className = 'relative';

    element.innerHTML = bladeTemplateHtml('posts-create');
    element.querySelector('[data-composer-avatar]').innerHTML = avatar(user, { size: 'md', ring: true });
    element.querySelector('[data-composer-input]').placeholder = 'Tulis sesuatu yang ingin kamu bagikan…';

    const form = element.querySelector('[data-composer-form]');
    const textarea = element.querySelector('[data-composer-input]');
    const counter = element.querySelector('[data-counter]');
    const submit = element.querySelector('[data-submit]');
    const submitLabel = element.querySelector('[data-submit-label]');
    const spinner = element.querySelector('[data-submit-spinner]');
    const imagePanel = element.querySelector('[data-image-panel]');
    const imageInput = element.querySelector('[data-image-input]');
    const imagePreview = element.querySelector('[data-image-preview]');
    const imagePreviewImg = imagePreview.querySelector('img');
    const imageNote = element.querySelector('[data-image-note]');
    const errorLabel = element.querySelector('[data-composer-error]');
    const toggleImageButton = element.querySelector('[data-toggle-image]');

    let busy = false;

    const autoGrow = () => {
        textarea.style.height = 'auto';

        // While detached from the document, scrollHeight is 0. Leave the
        // `rows` height in place so the placeholder is visible on first paint.
        if (textarea.scrollHeight > 0) {
            textarea.style.height = `${Math.min(textarea.scrollHeight, 220)}px`;
        }
    };

    const paint = () => {
        const length = textarea.value.length;
        counter.textContent = `${length}/255`;
        counter.classList.toggle('text-coral', length > 230);
        submit.disabled = busy || textarea.value.trim().length === 0;
    };

    const paintPreview = () => {
        const raw = imageInput.value.trim();
        const url = safeImageUrl(raw);

        if (!raw) {
            imagePreview.classList.add('hidden');
            imageNote.classList.add('hidden');
            imagePreviewImg.removeAttribute('src');
            return;
        }

        if (!url) {
            imagePreview.classList.add('hidden');
            imageNote.textContent = 'Tautan gambar tidak valid. Gunakan alamat http atau https.';
            imageNote.classList.remove('hidden');
            return;
        }

        imageNote.classList.add('hidden');
        imagePreviewImg.src = url;
        imagePreview.classList.remove('hidden');
    };

    const openImagePanel = () => {
        imagePanel.classList.remove('hidden');
        toggleImageButton.setAttribute('aria-expanded', 'true');
        toggleImageButton.classList.add('text-iris', 'bg-iris/10');
        window.setTimeout(() => imageInput.focus(), 80);
    };

    const closeImagePanel = (clear = false) => {
        imagePanel.classList.add('hidden');
        toggleImageButton.setAttribute('aria-expanded', 'false');
        toggleImageButton.classList.remove('text-iris', 'bg-iris/10');
        if (clear) {
            imageInput.value = '';
            paintPreview();
        }
    };

    textarea.addEventListener('input', () => {
        autoGrow();
        paint();
    });

    textarea.addEventListener('keydown', (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            event.preventDefault();
            form.requestSubmit();
        }
    });

    toggleImageButton.addEventListener('click', () => {
        if (imagePanel.classList.contains('hidden')) openImagePanel();
        else closeImagePanel();
    });

    element.querySelector('[data-image-remove]')?.addEventListener('click', () => closeImagePanel(true));

    imageInput.addEventListener('input', paintPreview);
    imageInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            form.requestSubmit();
        }
    });

    imagePreviewImg.addEventListener('error', () => {
        imagePreview.classList.add('hidden');
        imageNote.textContent = 'Gambar tidak dapat dimuat. Periksa kembali tautannya.';
        imageNote.classList.remove('hidden');
    });

    element.querySelector('[data-insert-tag]')?.addEventListener('click', () => {
        const snippet = textarea.value && !textarea.value.endsWith(' ') ? ' #' : '#';
        textarea.setRangeText(snippet, textarea.selectionStart, textarea.selectionEnd, 'end');
        textarea.focus();
        autoGrow();
        paint();
    });

    const emojis = ['\u2728', '\u{1F33F}', '\u2615', '\u{1F319}', '\u{1F4A1}', '\u{1F90D}'];
    element.querySelector('[data-insert-smile]')?.addEventListener('click', () => {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        textarea.setRangeText(emoji, textarea.selectionStart, textarea.selectionEnd, 'end');
        textarea.focus();
        autoGrow();
        paint();
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (busy) return;

        const content = textarea.value.trim();
        const imageUrl = imageInput.value.trim();

        errorLabel.classList.add('hidden');

        if (!content) {
            errorLabel.textContent = 'Tulis sesuatu sebelum membagikannya.';
            errorLabel.classList.remove('hidden');
            textarea.focus();
            return;
        }

        if (content.length > 255) {
            errorLabel.textContent = 'Cerita maksimal 255 karakter.';
            errorLabel.classList.remove('hidden');
            return;
        }

        if (imageUrl && !safeImageUrl(imageUrl)) {
            errorLabel.textContent = 'Tautan gambar tidak valid. Gunakan alamat http atau https.';
            errorLabel.classList.remove('hidden');
            openImagePanel();
            return;
        }

        busy = true;
        submit.disabled = true;
        submitLabel.textContent = 'Mengirim…';
        spinner.classList.remove('hidden');

        try {
            const response = await api.posts.create({ content, image_url: imageUrl || null });
            const created = response?.data;

            if (!created) throw new Error('Cerita tidak kembali dari server.');

            created.comments = created.comments || [];
            created.likes = created.likes || [];
            created.user = created.user || user;
            upsertPost(created, { prepend: true });

            textarea.value = '';
            closeImagePanel(true);
            autoGrow();
            paint();
            errorLabel.classList.add('hidden');

            toast.success('Cerita dibagikan', 'Semoga menemukan orang yang tepat.');
            onCreated?.(created);
            textarea.blur();
        } catch (error) {
            errorLabel.textContent = error.message || 'Cerita belum terkirim. Coba lagi.';
            errorLabel.classList.remove('hidden');
            toast.error('Belum terkirim', error.message);
        } finally {
            busy = false;
            submitLabel.textContent = 'Bagikan';
            spinner.classList.add('hidden');
            paint();
        }
    });

    if (prefill) textarea.value = String(prefill);

    autoGrow();
    paint();

    element.focus = () => textarea.focus();

    return element;
}

export function openPostComposer(prefill = '') {
    let modal;
    const composer = createComposer({
        prefill,
        onCreated: () => modal?.close(),
    });

    modal = openModal({
        eyebrow: 'Cerita baru',
        title: 'Buat postingan',
        description: 'Bagikan cerita atau momen yang ingin kamu simpan bersama.',
        content: composer,
        size: 'max-w-xl',
    });

    return modal;
}
