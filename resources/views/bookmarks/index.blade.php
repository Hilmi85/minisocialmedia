<template data-blade-template="bookmarks-index">
    <div class="space-y-5 animate-fade-up">
        <header class="relative overflow-hidden rounded-3xl border border-line/10 bg-gradient-to-br from-iris/[0.1] via-surface/65 to-mint/[0.07] p-4 sm:rounded-4xl sm:p-8">
            <div class="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full bg-iris/15 blur-3xl"></div>
            <div class="relative flex flex-wrap items-start justify-between gap-4">
                <div>
                    <p class="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-iris"><span class="h-px w-7 bg-iris/50"></span> Koleksi</p>
                    <h1 class="text-balance font-display text-[30px] leading-[1.02] tracking-tight text-ink sm:text-[44px]">Disimpan untuk<br><span class="italic text-iris">nanti</span>.</h1>
                    <p class="mt-2.5 max-w-md text-[12px] leading-relaxed text-muted sm:text-[13px]">Cerita yang ingin kamu baca ulang, renungkan, atau simpan baik-baik.</p>
                </div>
                <div class="flex items-center gap-2">
                    <span class="inline-flex items-center gap-2 rounded-full border border-line/10 bg-surface/60 px-3 py-2 text-[10px] font-semibold text-muted backdrop-blur sm:px-3.5 sm:text-[11px]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5 text-iris"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" stroke-linejoin="round"/></svg>
                        <span data-saved-count>0 tersimpan</span>
                    </span>
                    <button type="button" data-saved-clear class="icon-btn hidden border border-line/10 bg-surface/60 backdrop-blur" aria-label="Bersihkan simpanan" title="Bersihkan">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4"><path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 14h11l1-14M9 7V4h6v3" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                </div>
            </div>
            <div data-saved-search-wrap class="relative mt-4 hidden items-center gap-2 rounded-2xl border border-line/10 bg-surface/60 px-3.5 py-2.5 backdrop-blur sm:mt-6">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4 shrink-0 text-muted"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2" stroke-linecap="round"/></svg>
                <input data-saved-search type="search" placeholder="Cari di simpananmu…" class="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-muted/50">
            </div>
        </header>
        <div data-saved-list class="space-y-4"></div>
    </div>
</template>
