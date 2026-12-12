<template data-blade-template="activity-index">
    <div class="space-y-5 animate-fade-up">
        <header class="flex items-start justify-between gap-4">
            <div>
                <p class="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-iris"><span class="h-px w-7 bg-iris/50"></span> Aktivitas</p>
                <h1 class="text-balance font-display text-[30px] leading-[1.02] tracking-tight text-ink sm:text-[44px]">Jejak kecil<br><span class="italic text-iris">yang berarti</span>.</h1>
                <p class="mt-2.5 max-w-md text-[12px] leading-relaxed text-muted sm:text-[13px]">Setiap suka dan balasan adalah tanda bahwa ceritamu sampai ke seseorang.</p>
            </div>
            <span class="mt-2 hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line/10 bg-surface/60 text-iris sm:flex">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
        </header>
        <div class="grid grid-cols-3 gap-2 sm:gap-2.5">
            <div class="aura-card !rounded-2xl p-3 sm:p-4"><div class="flex items-center gap-1.5 text-coral"><span class="text-[10px] font-bold uppercase tracking-wide">Suka</span></div><p data-activity-likes class="mt-2 font-display text-[24px] leading-none text-ink sm:text-[28px]">0</p></div>
            <div class="aura-card !rounded-2xl p-3 sm:p-4"><div class="flex items-center gap-1.5 text-iris"><span class="text-[10px] font-bold uppercase tracking-wide">Balasan</span></div><p data-activity-comments class="mt-2 font-display text-[24px] leading-none text-ink sm:text-[28px]">0</p></div>
            <div class="aura-card !rounded-2xl p-3 sm:p-4"><div class="flex items-center gap-1.5 text-mint-deep dark:text-mint"><span class="text-[10px] font-bold uppercase tracking-wide">Cerita</span></div><p data-activity-posts class="mt-2 font-display text-[24px] leading-none text-ink sm:text-[28px]">0</p></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="segmented">
                <button type="button" data-activity-filter="all">Semua</button>
                <button type="button" data-activity-filter="like">Suka <span data-activity-like-count class="ml-1 text-[9px] text-muted/60">0</span></button>
                <button type="button" data-activity-filter="comment">Balasan <span data-activity-comment-count class="ml-1 text-[9px] text-muted/60">0</span></button>
            </div>
            <span data-activity-total class="text-[10px] font-medium text-muted/55">0 momen</span>
        </div>
        <div data-activity-list></div>
    </div>
</template>
