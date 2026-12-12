import { icon } from './icons';

export function openLightbox(url, caption = '') {
    if (!url) return;

    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl animate-fade-in';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Pratinjau gambar');
    overlay.innerHTML = `
        <button type="button" data-close class="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20" aria-label="Tutup pratinjau">
            ${icon('close', 'h-5 w-5')}
        </button>
        <figure class="max-h-full w-full max-w-5xl animate-scale-in text-center">
            <img src="${url}" alt="${caption.replace(/"/g, '&quot;')}" class="mx-auto max-h-[82vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" />
            ${caption ? `<figcaption class="mx-auto mt-4 max-w-2xl text-sm text-white/70">${caption}</figcaption>` : ''}
        </figure>
    `;

    const close = () => {
        overlay.remove();
        document.body.style.overflow = '';
    };

    overlay.addEventListener('click', (event) => {
        if (event.target === overlay || event.target.closest('[data-close]')) close();
    });

    const onKeyDown = (event) => {
        if (event.key === 'Escape') {
            close();
            document.removeEventListener('keydown', onKeyDown);
        }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(overlay);
}
