<template data-blade-template="search-index">
    <div class="fixed inset-0 z-[90] flex items-start justify-center bg-ink/25 px-3 pt-[7vh] backdrop-blur-md animate-fade-in sm:px-4 sm:pt-[10vh]">
        <div class="w-full max-w-xl overflow-hidden rounded-3xl border border-line/10 bg-surface/95 shadow-lift backdrop-blur-2xl animate-scale-in sm:rounded-4xl">
            <div class="flex items-center gap-2.5 border-b border-line/10 px-3.5 py-3 sm:gap-3 sm:px-5 sm:py-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5 shrink-0 text-muted"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2" stroke-linecap="round"/></svg>
                <input data-palette-input type="search" autocomplete="off" spellcheck="false" placeholder="Cari orang, cerita, atau tagar…" class="w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-muted/60 sm:text-[15px]">
                <button type="button" data-palette-close class="hidden rounded-lg border border-line/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted transition hover:bg-ink/5 sm:block">Esc</button>
            </div>
            <div data-palette-results class="max-h-[64vh] overflow-y-auto p-2 sm:max-h-[58vh] sm:p-2.5"></div>
            <div class="flex items-center justify-between border-t border-line/10 px-3.5 py-2.5 text-[9px] font-medium text-muted/70 sm:px-5 sm:py-3 sm:text-[10.5px]">
                <span class="flex items-center gap-2 sm:gap-3">
                    <span class="inline-flex items-center gap-1"><kbd class="rounded border border-line/15 bg-canvas px-1.5 py-0.5 text-[9px] font-bold">↑</kbd><kbd class="rounded border border-line/15 bg-canvas px-1.5 py-0.5 text-[9px] font-bold">↓</kbd> jelajah</span>
                    <span class="inline-flex items-center gap-1"><kbd class="rounded border border-line/15 bg-canvas px-1.5 py-0.5 text-[9px] font-bold">↵</kbd> buka</span>
                </span>
                <span data-palette-count></span>
            </div>
        </div>
    </div>
</template>
