<template data-blade-template="comments-index">
    <div data-comment-list class="space-y-3"></div>
    <form data-comment-form class="mt-3 flex items-start gap-2 sm:mt-4 sm:gap-2.5">
        <div data-comment-avatar class="mt-0.5 shrink-0"></div>
        <div class="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-line/15 bg-canvas/50 py-1.5 pl-3 pr-1.5 transition focus-within:border-iris/45 focus-within:bg-surface focus-within:ring-4 focus-within:ring-iris/10 sm:pl-3.5">
            <input data-comment-input type="text" maxlength="255" autocomplete="off" placeholder="Tulis balasan yang hangat…" class="min-w-0 flex-1 bg-transparent py-1.5 text-[12px] text-ink outline-none placeholder:text-muted/55 sm:text-[13px]" aria-label="Tulis komentar">
            <button type="submit" data-comment-send class="button-icon-primary inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition disabled:opacity-35" aria-label="Kirim komentar" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M4 12h16M14 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
        </div>
    </form>
</template>
