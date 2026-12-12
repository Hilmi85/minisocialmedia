<aside id="sidebar" class="fixed inset-y-0 left-0 z-40 hidden w-[276px] flex-col overflow-y-auto overscroll-contain border-r border-line/10 bg-surface/55 px-4 pb-5 pt-6 backdrop-blur-2xl lg:flex" aria-label="Navigasi utama">
    <div class="flex items-center justify-between px-1.5">
        <a href="#/feed" class="group flex items-center gap-2.5" aria-label="Aura — Beranda">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-canvas shadow-soft"><svg viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M12 3.5c4.1 0 7.5 3.3 7.5 7.4S16.1 18.3 12 18.3c-2 0-3.8-.8-5.1-2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="13.6" cy="10.9" r="2.5" fill="currentColor"/></svg></span>
            <span class="font-display text-[27px] leading-none tracking-tight text-ink">aura<span class="text-coral">.</span></span>
        </a>
        <button type="button" data-theme-toggle data-theme-icon-only="true" class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line/10 bg-surface/50 text-muted transition hover:bg-surface hover:text-ink" title="Ganti tema" aria-label="Ganti tema"></button>
    </div>

    <div class="mt-7 px-1">
        <button type="button" data-open-composer class="btn-primary group w-full !justify-between !rounded-2xl !px-4 !py-3">
            <span class="flex items-center gap-2.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-[18px] w-[18px]"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg><span>Buat cerita</span></span>
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-90"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5"><path d="M12 3v18M3 12h18" stroke-linecap="round"/></svg></span>
        </button>
    </div>

    <div class="mt-3 px-1">
        <button type="button" data-open-search class="flex w-full items-center gap-3 rounded-2xl border border-line/10 bg-surface/45 px-3.5 py-2.5 text-left text-[13px] text-muted transition-all hover:border-iris/25 hover:bg-surface hover:text-ink">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4 shrink-0"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2" stroke-linecap="round"/></svg>
            <span class="flex-1">Cari di Aura</span><kbd data-search-shortcut class="rounded-md border border-line/15 bg-canvas px-1.5 py-0.5 text-[9px] font-bold text-muted/60"></kbd>
        </button>
    </div>

    <nav class="mt-7 space-y-1" aria-label="Menu Aura">
        <p class="px-4 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted/50">Ruangmu</p>
        <a href="#/feed" data-nav-name="feed" class="nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" stroke-linejoin="round"/></svg><span>Beranda</span></a>
        <a href="#/explore" data-nav-name="explore" class="nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.4 5-4.6 2 2-4.6 5-2.4Z" stroke-linejoin="round"/></svg><span>Jelajah</span></a>
        <a href="#/messages" data-nav-name="messages" class="nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-9.5A7.5 7.5 0 0 1 10.5 4H12a8 8 0 0 1 8 7.5Z" stroke-linejoin="round"/></svg><span>Pesan</span><span data-message-badge class="sidebar-link-badge hidden">0</span></a>
        <a href="#/activity" data-nav-name="activity" class="nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><path d="m12 3 1.5 6.5L20 12l-6.5 1.5L12 20l-1.5-6.5L4 12l6.5-2.5L12 3Z" stroke-linejoin="round"/></svg><span>Aktivitas</span><span data-activity-dot class="ml-auto hidden h-2 w-2 rounded-full bg-coral"></span></a>
        <a href="#/saved" data-nav-name="saved" class="nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" stroke-linejoin="round"/></svg><span>Disimpan</span><span data-saved-badge class="ml-auto hidden text-[10px] font-bold text-muted/60"></span></a>
        <a href="#/profile" data-nav-name="profile" class="nav-link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0" stroke-linecap="round"/></svg><span>Profil</span></a>
        <button type="button" data-logout class="nav-link w-full text-left hover:!bg-coral/10 hover:!text-coral" aria-label="Keluar dari akun"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="nav-icon h-5 w-5"><path d="M10 17l5-5-5-5M15 12H3M21 4v16" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Keluar</span></button>
    </nav>

    <div class="mt-auto space-y-3 pt-6">
        <div class="rounded-xl border border-line/10 bg-surface/60 p-3">
            <button type="button" data-go-profile class="flex w-full items-center gap-3 rounded-2xl p-1.5 text-left transition hover:bg-ink/[0.04]">
                <span data-shell-desktop-avatar></span>
                <span class="min-w-0 flex-1"><span data-shell-name class="block truncate text-[12.5px] font-bold text-ink"></span><span data-shell-handle class="block truncate text-[10.5px] text-muted"></span></span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4 text-muted/50"><path d="m9 18 6-6-6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
        </div>
        <div class="space-y-1 px-2 text-center text-[9.5px] font-medium text-muted/45">
            <span class="block">Aura · v1.0</span>
            <span class="block">Dikembangkan oleh <strong class="font-semibold text-muted/65">Ilham Hilmi Hilmawan</strong></span>
        </div>
    </div>
</aside>

<div class="safe-bottom fixed inset-x-0 bottom-0 z-40 lg:hidden">
    <div id="mobile-nav" class="pointer-events-auto border-t border-line/10 bg-canvas/88 backdrop-blur-2xl">
        <nav class="mx-auto grid max-w-md grid-cols-5 items-end px-1 sm:px-2" aria-label="Navigasi seluler">
            <a href="#/feed" data-nav-name="feed" class="mobile-nav-link pt-2"><span class="mobile-nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5 sm:h-[22px] sm:w-[22px]"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" stroke-linejoin="round"/></svg></span><span>Beranda</span></a>
            <a href="#/explore" data-nav-name="explore" class="mobile-nav-link pt-2"><span class="mobile-nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5 sm:h-[22px] sm:w-[22px]"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.4 5-4.6 2 2-4.6 5-2.4Z" stroke-linejoin="round"/></svg></span><span>Jelajah</span></a>
            <a href="#/messages" data-nav-name="messages" class="mobile-nav-link relative pt-2"><span class="mobile-nav-icon relative"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5 sm:h-[22px] sm:w-[22px]"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-9.5A7.5 7.5 0 0 1 10.5 4H12a8 8 0 0 1 8 7.5Z" stroke-linejoin="round"/></svg><span data-message-badge-mobile class="theme-badge-peach absolute -right-2 -top-1.5 hidden min-w-[17px] rounded-full px-1 py-px text-center text-[9px] font-bold leading-4"></span></span><span>Pesan</span></a>
            <a href="#/saved" data-nav-name="saved" class="mobile-nav-link relative pt-2"><span class="mobile-nav-icon relative"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5 sm:h-[22px] sm:w-[22px]"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" stroke-linejoin="round"/></svg><span data-saved-badge-mobile class="theme-badge-peach absolute -right-2 -top-1.5 hidden min-w-[17px] rounded-full px-1 py-px text-center text-[9px] font-bold leading-4"></span></span><span>Disimpan</span></a>
            <a href="#/profile" data-nav-name="profile" class="mobile-nav-link pt-2"><span class="mobile-nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5 sm:h-[22px] sm:w-[22px]"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0" stroke-linecap="round"/></svg></span><span>Profil</span></a>
        </nav>
    </div>
</div>
