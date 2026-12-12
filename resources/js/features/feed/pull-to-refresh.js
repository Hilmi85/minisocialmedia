export function bindPullToRefresh(container, { onRefresh, onError, threshold = 72 } = {}) {
    const indicator = container.querySelector('[data-feed-pull-indicator]');
    const pullIcon = container.querySelector('[data-feed-pull-icon]');
    const label = container.querySelector('[data-feed-pull-label]');

    if (!indicator || !pullIcon || !label || typeof onRefresh !== 'function') return () => {};

    let refreshing = false;
    let tracking = false;
    let startX = 0;
    let startY = 0;
    let distance = 0;

    const atPageTop = () => Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
    ) <= 0;

    const reset = () => {
        distance = 0;
        indicator.style.height = '0px';
        indicator.classList.remove('!transition-none');
        pullIcon.classList.remove('animate-spin-slow');
        pullIcon.style.transform = '';
        label.textContent = 'Tarik untuk memperbarui';
    };

    const refresh = async () => {
        if (refreshing) return;
        refreshing = true;
        tracking = false;
        indicator.style.height = '56px';
        pullIcon.classList.add('animate-spin-slow');
        pullIcon.style.transform = '';
        label.textContent = 'Memperbarui cerita…';

        try {
            await onRefresh();
        } catch (error) {
            onError?.(error);
        } finally {
            refreshing = false;
            indicator.classList.remove('!transition-none');
            indicator.style.height = '0px';
            window.setTimeout(reset, 180);
        }
    };

    const onTouchStart = (event) => {
        if (refreshing || !atPageTop() || event.touches.length !== 1) return;
        tracking = true;
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
        distance = 0;
    };

    const onTouchMove = (event) => {
        if (!tracking || refreshing || event.touches.length !== 1) return;

        const touch = event.touches[0];
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;

        if (deltaY <= 0 || !atPageTop()) {
            tracking = false;
            reset();
            return;
        }

        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            tracking = false;
            reset();
            return;
        }
        if (deltaY < 8) return;
        if (event.cancelable) event.preventDefault();

        distance = Math.min(deltaY, 88);
        indicator.classList.add('!transition-none');
        indicator.style.height = `${distance}px`;
        pullIcon.style.transform = `rotate(${Math.min((distance / threshold) * 360, 360)}deg)`;
        label.textContent = distance >= threshold
            ? 'Lepaskan untuk memperbarui'
            : 'Tarik untuk memperbarui';
    };

    const onTouchEnd = () => {
        if (!tracking) return;
        tracking = false;

        if (distance >= threshold) {
            indicator.classList.remove('!transition-none');
            void refresh();
        } else {
            reset();
        }
    };

    const onTouchCancel = () => {
        if (!tracking) return;
        tracking = false;
        reset();
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: false });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    container.addEventListener('touchcancel', onTouchCancel, { passive: true });

    return () => {
        tracking = false;
        container.removeEventListener('touchstart', onTouchStart);
        container.removeEventListener('touchmove', onTouchMove);
        container.removeEventListener('touchend', onTouchEnd);
        container.removeEventListener('touchcancel', onTouchCancel);
    };
}
