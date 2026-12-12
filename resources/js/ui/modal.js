import { icon } from './icons';

function root() {
    let element = document.getElementById('modal-root');

    if (!element) {
        element = document.createElement('div');
        element.id = 'modal-root';
        document.body.appendChild(element);
    }

    return element;
}

export function openModal(options = {}) {
    const {
        title = '',
        eyebrow = '',
        description = '',
        content = '',
        actions = [],
        size = 'max-w-lg',
        variant = 'default',
        onMount = null,
        dismissible = true,
    } = options;

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title || 'Dialog');

    backdrop.innerHTML = `
        <div class="modal-panel ${size} ${variant === 'danger' ? 'ring-1 ring-coral/20' : ''}">
            <div class="mb-5 flex items-start justify-between gap-4">
                <div class="min-w-0">
                    ${eyebrow ? `<p class="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-iris">${eyebrow}</p>` : ''}
                    <h2 class="font-display text-[30px] leading-tight text-ink">${title}</h2>
                    ${description ? `<p class="mt-2 text-[13.5px] leading-relaxed text-muted">${description}</p>` : ''}
                </div>
                ${dismissible ? `<button type="button" data-modal-close class="icon-btn -mr-1 -mt-1 shrink-0" aria-label="Tutup dialog">${icon('close', 'h-5 w-5')}</button>` : ''}
            </div>

            <div data-modal-body class="text-ink"></div>

            ${actions.length ? '<div data-modal-actions class="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end"></div>' : ''}
        </div>
    `;

    const body = backdrop.querySelector('[data-modal-body]');
    if (content instanceof Node) {
        body.appendChild(content);
    } else {
        body.innerHTML = content;
    }

    const actionsHost = backdrop.querySelector('[data-modal-actions]');
    const close = () => {
        if (!backdrop.isConnected) return;
        backdrop.style.opacity = '0';
        backdrop.style.transition = 'opacity .2s ease';
        backdrop.querySelector('.modal-panel').style.transform = 'scale(.98) translateY(8px)';
        backdrop.querySelector('.modal-panel').style.transition = 'all .2s ease';
        window.setTimeout(() => {
            backdrop.remove();
            if (!document.querySelector('.modal-backdrop')) {
                document.body.style.overflow = '';
            }
        }, 200);
    };

    actions.forEach((action, index) => {
        const button = document.createElement('button');
        const base = action.variant === 'primary'
            ? 'btn-primary'
            : action.variant === 'danger'
                ? 'btn-danger'
                : action.variant === 'ghost'
                    ? 'btn-ghost'
                    : 'btn-secondary';

        button.className = `${base} w-full sm:w-auto`;
        button.type = 'button';
        button.textContent = action.label;

        if (action.autoFocus) button.setAttribute('data-autofocus', '');

        button.addEventListener('click', async () => {
            if (!action.onClick) {
                close();
                return;
            }

            const original = button.textContent;
            button.disabled = true;
            button.classList.add('opacity-70');

            try {
                await action.onClick(close);
            } finally {
                button.disabled = false;
                button.classList.remove('opacity-70');
                button.textContent = original;
            }
        });

        button.style.animationDelay = `${index * 30}ms`;
        actionsHost?.appendChild(button);
    });

    backdrop.querySelector('[data-modal-close]')?.addEventListener('click', close);
    backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop && dismissible) close();
    });

    const onKeyDown = (event) => {
        if (event.key === 'Escape' && dismissible) {
            close();
        }
    };

    document.addEventListener('keydown', onKeyDown);
    const observer = new MutationObserver(() => {
        if (!backdrop.isConnected) {
            document.removeEventListener('keydown', onKeyDown);
            observer.disconnect();
            if (!document.querySelector('.modal-backdrop')) {
                document.body.style.overflow = '';
            }
        }
    });
    observer.observe(document.body, { childList: true });

    document.body.style.overflow = 'hidden';
    root().appendChild(backdrop);
    onMount?.(backdrop, close);

    window.setTimeout(() => {
        const focusTarget = backdrop.querySelector('[data-autofocus], input, textarea, select, [data-modal-close]');
        focusTarget?.focus({ preventScroll: true });
    }, 80);

    return { close, element: backdrop };
}

export function confirmDialog(options = {}) {
    const {
        title = 'Yakin ingin melanjutkan?',
        message = 'Tindakan ini tidak dapat dibatalkan.',
        confirmLabel = 'Lanjutkan',
        cancelLabel = 'Batal',
        danger = false,
        onConfirm,
    } = options;

    return openModal({
        title,
        description: message,
        size: 'max-w-md',
        variant: danger ? 'danger' : 'default',
        actions: [
            { label: cancelLabel, variant: 'ghost' },
            {
                label: confirmLabel,
                variant: danger ? 'danger' : 'primary',
                autoFocus: true,
                onClick: async (close) => {
                    await onConfirm?.();
                    close();
                },
            },
        ],
    });
}
