<template data-blade-template="messages-index">
    <div class="space-y-4 animate-fade-up">
        <header data-messages-header class="flex flex-wrap items-end justify-between gap-3">
            <div>
                <p class="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-iris"><span class="h-px w-7 bg-iris/50"></span> Pesan</p>
                <h1 class="text-balance font-display text-[30px] leading-[1.02] tracking-tight text-ink sm:text-[44px]">Percakapan yang<br><span class="italic text-iris">tinggal</span>.</h1>
                <p class="mt-2 max-w-md text-[12px] leading-relaxed text-muted sm:text-[13px]">Ruang privat untuk hal-hal yang tidak perlu ramai.</p>
            </div>
            <button type="button" data-new-chat class="btn-primary btn-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg> Pesan baru
            </button>
        </header>
        <div class="aura-card overflow-hidden">
            <div data-messages-grid class="grid lg:grid-cols-[318px_minmax(0,1fr)]">
                <aside data-inbox-panel class="flex min-h-0 flex-col border-line/10 lg:border-r"></aside>
                <section data-chat-panel class="hidden min-h-0 flex-col lg:flex"></section>
            </div>
        </div>
    </div>
</template>
