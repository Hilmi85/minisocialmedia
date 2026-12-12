<header id="mobile-header" class="safe-top sticky top-0 z-30 border-b border-line/10 bg-canvas/80 backdrop-blur-xl lg:hidden" aria-label="Header Aura">
    <div class="relative flex h-[56px] items-center justify-between gap-2 px-3 sm:h-[62px] sm:px-4">
        <button type="button" data-open-composer class="mobile-menu-trigger" aria-label="Buat cerita" title="Buat cerita"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="h-6 w-6" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></button>
        <a href="#/feed" class="absolute left-1/2 flex -translate-x-1/2 items-center gap-2" aria-label="Aura — Beranda">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-canvas shadow-soft">
                <svg viewBox="0 0 24 24" fill="none" class="h-5 w-5"><path d="M12 3.5c4.1 0 7.5 3.3 7.5 7.4S16.1 18.3 12 18.3c-2 0-3.8-.8-5.1-2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="13.6" cy="10.9" r="2.5" fill="currentColor"/></svg>
            </span>
            <span class="font-display text-[21px] leading-none tracking-tight text-ink sm:text-[24px]">aura<span class="text-coral">.</span></span>
        </a>
        <details data-mobile-actions class="relative">
            <summary class="mobile-menu-trigger" aria-label="Buka menu"><svg viewBox="0 0 24 24" fill="currentColor" class="h-6 w-6" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg><span class="sr-only">Menu</span></summary>
            <div data-mobile-menu class="absolute right-0 top-[calc(100%+0.55rem)] z-50 w-[min(14rem,calc(100vw-1.5rem))] rounded-xl border border-line/10 bg-surface p-1.5 text-ink shadow-lift">
                <button type="button" data-open-search data-mobile-menu-action class="mobile-menu-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[18px] w-[18px]"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2" stroke-linecap="round"/></svg><span>Cari di Aura</span></button>
                <button type="button" data-mobile-activity data-mobile-menu-action class="mobile-menu-item relative"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[18px] w-[18px]"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="flex-1">Aktivitas</span><span data-activity-dot-mobile class="hidden h-2 w-2 rounded-full bg-coral"></span></button>
                <a href="#/profile" data-mobile-menu-action class="mobile-menu-item"><span data-shell-mobile-avatar class="-ml-0.5"></span><span>Profil</span></a>
                <button type="button" data-theme-toggle data-mobile-menu-action class="mobile-menu-item" aria-label="Ganti tema"><svg data-theme-menu-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[18px] w-[18px]"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/></svg><span data-theme-label>Ganti tema</span></button>
                <div class="my-1 border-t border-line/10"></div>
                <button type="button" data-logout data-mobile-menu-action class="mobile-menu-item text-coral hover:bg-coral/10"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[18px] w-[18px]" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3M21 4v16" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Keluar</span></button>
            </div>
        </details>
    </div>
</header>
