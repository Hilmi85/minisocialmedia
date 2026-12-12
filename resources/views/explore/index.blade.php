<template data-blade-template="explore-index">
    <div class="space-y-5 animate-fade-up">
        <header class="rounded-xl border border-line/10 bg-surface/60 p-4 sm:p-6">
            <div>
                <p class="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-iris"><span class="h-px w-7 bg-iris/50"></span> Jelajah Aura</p>
                <h1 class="text-balance font-display text-[30px] leading-[1.02] tracking-tight text-ink sm:text-[48px]">Temukan <span class="italic text-iris">yang baru</span>,<br class="hidden sm:block"> temukan <span class="italic text-coral">yang nyata</span>.</h1>
                <p class="mt-3 max-w-lg text-[12px] leading-relaxed text-muted sm:text-[13px]">Telusuri cerita, orang, dan gagasan yang sedang tumbuh di ruang ini.</p>
            </div>
        </header>
        <div class="aura-card p-1">
            <div class="flex items-center gap-2 rounded-lg border border-line/10 bg-surface/70 px-3 py-1.5 sm:px-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4 shrink-0 text-muted sm:h-5 sm:w-5"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2" stroke-linecap="round"/></svg>
                <input data-explore-search type="search" placeholder="Cari nama, cerita, atau #tagar…" class="w-full bg-transparent py-2.5 text-[14px] text-ink outline-none placeholder:text-muted/55 sm:py-3 sm:text-[15px]" aria-label="Cari di Aura">
                <button type="button" data-explore-clear class="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-ink/5 hover:text-ink" aria-label="Hapus pencarian">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4"><path d="m6 6 12 12M18 6 6 18" stroke-linecap="round"/></svg>
                </button>
                <kbd data-explore-shortcut class="hidden shrink-0 rounded-md border border-line/15 bg-canvas px-1.5 py-1 text-[9px] font-bold text-muted/50 sm:block"></kbd>
            </div>
        </div>
        <div data-explore-tags class="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar"></div>
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="segmented">
                <button type="button" data-explore-tab="all">Semua</button>
                <button type="button" data-explore-tab="posts">Cerita <span data-explore-post-count class="ml-1 text-[9px] text-muted/60">0</span></button>
                <button type="button" data-explore-tab="people">Orang <span data-explore-people-count class="ml-1 text-[9px] text-muted/60">0</span></button>
            </div>
            <p data-explore-summary class="text-[10px] font-medium text-muted/60 sm:text-[10.5px]"></p>
        </div>
        <div data-explore-results class="space-y-6"></div>
    </div>
</template>
