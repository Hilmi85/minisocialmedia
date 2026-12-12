<template data-blade-template="posts-create">
    <form data-composer-form class="relative">
        <div class="flex items-start gap-3">
            <div data-composer-avatar class="shrink-0"></div>
            <div class="min-w-0 flex-1 pt-0.5">
                <textarea data-composer-input rows="2" maxlength="255" class="w-full resize-none bg-transparent text-[14px] leading-relaxed text-ink outline-none placeholder:text-muted/55 sm:text-[15px]" aria-label="Tulis cerita baru"></textarea>
                <div data-composer-error class="hidden text-[11.5px] font-medium text-coral"></div>
            </div>
        </div>
        <div data-image-panel class="hidden pt-3">
            <div class="rounded-2xl border border-line/10 bg-canvas/50 p-3">
                <div class="flex items-center gap-2">
                    <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-iris/10 text-iris"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                    <input data-image-input type="url" class="min-w-0 flex-1 bg-transparent text-[12.5px] text-ink outline-none placeholder:text-muted/50" placeholder="Tempel tautan gambar publik (https://…)" aria-label="Tautan gambar">
                    <button type="button" data-image-remove class="icon-btn-sm" aria-label="Hapus gambar">×</button>
                </div>
                <p data-image-note class="mt-1.5 hidden pl-10 text-[10.5px] font-medium text-coral"></p>
                <div data-image-preview class="mt-3 hidden overflow-hidden rounded-xl border border-line/10"><img src="" alt="Pratinjau gambar" class="max-h-56 w-full object-cover"></div>
            </div>
        </div>
        <div class="mt-3 flex items-center justify-between gap-2 border-t border-line/[0.08] pt-3">
            <div class="flex items-center gap-0.5">
                <button type="button" data-toggle-image class="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-[11px] font-semibold text-muted transition hover:bg-iris/10 hover:text-iris sm:px-2.5 sm:text-[11.5px]" aria-expanded="false"><span class="text-base leading-none">▧</span><span>Gambar</span></button>
                <button type="button" data-insert-tag class="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-[11px] font-semibold text-muted transition hover:bg-iris/10 hover:text-iris sm:px-2.5 sm:text-[11.5px]"><span class="text-base leading-none">#</span><span class="hidden sm:inline">Tagar</span></button>
                <button type="button" data-insert-smile class="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-iris/10 hover:text-iris" aria-label="Sisipkan emoji"><span class="text-base">☺</span></button>
            </div>
            <div class="flex items-center gap-2">
                <span data-counter class="text-[9px] font-semibold tabular-nums text-muted/45 sm:text-[10px]">0/255</span>
                <button type="submit" data-submit class="btn-primary btn-sm !px-3 sm:!px-4" disabled>
                    <span data-submit-label>Bagikan</span>
                    <span data-submit-spinner class="hidden h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M4 12h16M14 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
            </div>
        </div>
    </form>
</template>
