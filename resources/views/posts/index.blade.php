<template data-blade-template="posts-index">
    <div class="space-y-4 sm:space-y-6">
        <h1 class="sr-only">Beranda Aura</h1>
        <div data-feed-pull-indicator class="pointer-events-none flex h-0 items-center justify-center gap-2 overflow-hidden text-[11px] font-medium text-muted transition-[height] duration-150" aria-live="polite" aria-hidden="true">
            <svg data-feed-pull-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4"><path d="M20 7v5h-5M4 17v-5h5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 9a7 7 0 0 1 11.8-2L20 12M4 12l2.7 5a7 7 0 0 0 11.8-2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span data-feed-pull-label>Tarik untuk memperbarui</span>
        </div>
        <div data-strip-host class="animate-fade-up" style="animation-delay: 120ms"></div>

        <div class="flex items-center gap-2 px-1 pt-1">
            <h2 class="text-[13px] font-semibold tracking-tight text-ink">Cerita terbaru</h2>
            <span data-feed-count class="rounded-full bg-ink/[0.05] px-1.5 py-0.5 text-[9px] font-bold text-muted/60">0</span>
        </div>

        <div data-feed-list class="space-y-4"></div>
        <div data-feed-end class="hidden flex-col items-center gap-2 py-8 text-center sm:py-10">
            <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line/10 bg-surface/60 text-muted/60 sm:h-12 sm:w-12">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M4 19.5c4.2-1 7.5-4.4 8.5-8.5 1 4.1 4.3 7.5 8.5 8.5-4.2 1-7.5 4.3-8.5 8.5-1-4.2-4.3-7.5-8.5-8.5Z" transform="translate(0 -4)"/><path d="m8 5 1 2M17 4l-.5 2" stroke-linecap="round"/></svg>
            </span>
            <p class="text-[13px] font-semibold text-ink">Kamu sudah menyusul semua cerita.</p>
            <p class="max-w-xs text-[11px] leading-relaxed text-muted sm:text-[11.5px]">Gunakan tombol + di navbar untuk membagikan postingan pertamamu.</p>
        </div>
    </div>
</template>
