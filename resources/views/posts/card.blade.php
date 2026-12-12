<template data-blade-template="posts-card">
    <article class="post-card aura-card p-4 transition-colors duration-200 sm:p-5">
        <header class="flex items-center gap-3">
            <a data-author-profile class="shrink-0" aria-label="Lihat profil">
                <span data-author-avatar></span>
            </a>
            <div class="min-w-0 flex-1">
                <div class="flex min-w-0 items-center gap-1.5">
                    <a data-author-profile data-author-name class="truncate text-[13.5px] font-bold text-ink transition hover:text-iris"></a>
                    <span class="shrink-0 rounded-full bg-iris/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-iris">Aura</span>
                </div>
                <div class="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-muted">
                    <span data-author-handle class="truncate"></span><span class="text-muted/30">·</span>
                    <a data-post-time class="shrink-0 transition hover:text-ink"></a>
                    <span class="hidden text-muted/30 sm:inline">·</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="hidden h-3 w-3 text-muted/40 sm:inline"><circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
                </div>
            </div>
            <div class="relative shrink-0">
                <button type="button" data-menu-toggle class="icon-btn-sm -mr-1 -mt-1" aria-label="Opsi cerita" aria-haspopup="menu" aria-expanded="false"><span class="text-lg leading-none">···</span></button>
                <div data-menu class="absolute right-0 top-10 z-30 hidden w-56 rounded-2xl border border-line/10 bg-surface/95 p-1.5 shadow-lift backdrop-blur-2xl animate-scale-in" role="menu"></div>
            </div>
        </header>
        <div data-content class="rich-text mt-4"></div>
        <div data-media class="mt-4 hidden"></div>
        <div data-stats class="mt-3.5 flex min-h-[22px] items-center justify-between gap-3"></div>
        <div class="mt-3 flex items-center justify-between gap-1 border-t border-line/[0.08] pt-2">
            <div class="flex items-center gap-0.5" data-actions-left></div>
            <button type="button" data-bookmark class="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-200 hover:bg-iris/10 hover:text-iris active:scale-95" aria-label="Simpan cerita" aria-pressed="false"></button>
        </div>
        <div data-comments class="hidden"></div>
    </article>
</template>
