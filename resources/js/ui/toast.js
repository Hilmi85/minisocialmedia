import { icon } from './icons';
import { escapeHtml } from '../core/format';

const variants = {
    success: {
        icon: 'check-circle',
        shell: 'bg-mint/12 text-mint-deep dark:text-mint',
        bar: 'bg-mint',
    },
    error: {
        icon: 'alert',
        shell: 'bg-coral/12 text-coral-deep dark:text-coral',
        bar: 'bg-coral',
    },
    info: {
        icon: 'sparkles',
        shell: 'bg-iris/12 text-iris',
        bar: 'bg-iris',
    },
    message: {
        icon: 'message',
        shell: 'bg-iris/12 text-iris',
        bar: 'bg-iris',
    },
};

function container() {
    let root = document.getElementById('toast-root');

    if (!root) {
        root = document.createElement('div');
        root.id = 'toast-root';
        root.className = 'pointer-events-none fixed inset-x-0 top-4 z-[120] flex flex-col items-center gap-2 px-4 sm:left-auto sm:right-6 sm:top-6 sm:items-end sm:px-0';
        document.body.appendChild(root);
    }

    return root;
}

export function toast(message, options = {}) {
    const {
        type = 'info',
        description = '',
        duration = 3800,
        action = null,
    } = typeof options === 'string' ? { type: options } : options;

    const variant = variants[type] || variants.info;
    const element = document.createElement('div');
    element.className = 'toast-card';
    element.setAttribute('role', 'status');
    element.innerHTML = `
        <span class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${variant.shell}">
            ${icon(variant.icon, 'h-[18px] w-[18px]')}
        </span>
        <div class="min-w-0 flex-1">
            <p class="text-[13.5px] font-semibold leading-snug text-ink">${escapeHtml(message)}</p>
            ${description ? `<p class="mt-0.5 text-[12.5px] leading-relaxed text-muted">${escapeHtml(description)}</p>` : ''}
            ${action ? `<button type="button" data-toast-action class="mt-2 text-[12px] font-bold text-iris hover:underline">${escapeHtml(action.label)}</button>` : ''}
        </div>
        <button type="button" data-toast-close class="icon-btn-sm -mr-1 -mt-1" aria-label="Tutup notifikasi">
            ${icon('close', 'h-4 w-4')}
        </button>
    `;

    const remove = () => {
        element.style.transition = 'opacity .25s ease, transform .25s ease';
        element.style.opacity = '0';
        element.style.transform = 'translateY(8px) scale(.97)';
        window.setTimeout(() => element.remove(), 260);
    };

    let timer = window.setTimeout(remove, duration);

    element.querySelector('[data-toast-close]')?.addEventListener('click', () => {
        window.clearTimeout(timer);
        remove();
    });

    element.querySelector('[data-toast-action]')?.addEventListener('click', () => {
        action?.onClick?.();
        window.clearTimeout(timer);
        remove();
    });

    element.addEventListener('mouseenter', () => window.clearTimeout(timer));
    element.addEventListener('mouseleave', () => {
        timer = window.setTimeout(remove, 1200);
    });

    container().appendChild(element);
    return remove;
}

toast.success = (message, description) => toast(message, { type: 'success', description });
toast.error = (message, description) => toast(message, { type: 'error', description });
toast.info = (message, description) => toast(message, { type: 'info', description });
