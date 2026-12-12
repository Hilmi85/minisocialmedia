<template data-blade-template="profile-index">
    <div class="space-y-5 animate-fade-up">
        <div class="aura-card overflow-hidden">
            <div class="cover-mesh grain relative h-32 overflow-hidden sm:h-56">
                <div class="absolute -right-10 -top-16 h-56 w-56 rounded-full border border-white/20 bg-white/10 blur-sm"></div>
                <div class="absolute bottom-[-50px] left-[18%] h-40 w-40 rounded-full border border-white/15"></div>
                <div class="absolute right-[22%] top-8 h-3 w-3 rounded-full bg-gold/80"></div>
                <div class="absolute right-[30%] top-16 h-1.5 w-1.5 rounded-full bg-white/60"></div>
                <div data-profile-initial class="absolute bottom-6 left-6 font-display text-[64px] leading-none text-white/15 sm:text-[88px]"></div>
                <div class="absolute right-3 top-3 flex items-center gap-2 sm:right-4 sm:top-4">
                    <button type="button" data-profile-back class="hidden h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition hover:bg-black/35" aria-label="Kembali">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="m15 18-6-6 6-6M9 12h11" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                    <button type="button" data-share-profile class="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3 text-[10px] font-semibold text-white backdrop-blur transition hover:bg-black/35 sm:px-3.5 sm:text-[11px]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4"/></svg> Bagikan
                    </button>
                </div>
            </div>
            <div class="px-4 pb-5 sm:px-8 sm:pb-8">
                <div class="-mt-11 flex flex-wrap items-end justify-between gap-3 sm:-mt-14 sm:gap-4">
                    <div class="profile-avatar-frame relative rounded-full p-[3px] shadow-soft"><div class="relative rounded-full border-[4px] border-surface bg-surface"><div data-profile-avatar></div><span class="absolute bottom-2 right-2 h-4 w-4 rounded-full border-[3px] border-surface bg-mint"></span></div></div>
                    <div data-profile-actions class="flex flex-wrap items-center gap-2">
                        <button type="button" data-profile-write class="btn-primary btn-sm">Tulis cerita</button>
                        <a href="#/saved" data-profile-saved class="btn-secondary btn-sm">Disimpan</a>
                        <button type="button" data-profile-message class="btn-primary btn-sm">Kirim pesan</button>
                        <button type="button" data-profile-follow class="btn-secondary btn-sm">Ikuti</button>
                    </div>
                </div>
                <div class="mt-4">
                    <div class="flex flex-wrap items-center gap-2.5"><h1 data-profile-name class="font-display text-[30px] leading-tight tracking-tight text-ink sm:text-[40px]"></h1><span data-profile-you class="chip hidden !border-iris/20 !bg-iris/[0.08] !text-iris">Kamu</span></div>
                    <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted sm:text-[12px]">
                        <span data-profile-handle class="font-medium"></span><span class="text-muted/30">·</span>
                        <span class="inline-flex items-center gap-1.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-3.5 w-3.5"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M3.5 9h17" stroke-linecap="round"/></svg> Bergabung <span data-profile-joined></span></span><span class="text-muted/30">·</span>
                        <span class="inline-flex items-center gap-1.5">Anggota Aura</span>
                    </div>
                    <p data-profile-bio class="mt-3 max-w-lg text-pretty text-[12px] leading-relaxed text-muted sm:text-[13px]"></p>
                </div>
                <div class="profile-stats mt-5 grid max-w-md grid-cols-3 gap-2 sm:mt-6">
                    <div class="rounded-2xl border border-line/10 bg-canvas/40 px-2 py-2.5 text-center sm:px-3 sm:py-3"><p data-profile-post-count class="stat-number">0</p><p class="stat-label mt-1">Cerita</p></div>
                    <div class="rounded-2xl border border-line/10 bg-canvas/40 px-2 py-2.5 text-center sm:px-3 sm:py-3"><p data-profile-like-count class="stat-number">0</p><p class="stat-label mt-1">Suka</p></div>
                    <div class="rounded-2xl border border-line/10 bg-canvas/40 px-2 py-2.5 text-center sm:px-3 sm:py-3"><p data-profile-comment-count class="stat-number">0</p><p class="stat-label mt-1">Balasan</p></div>
                </div>
            </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-1 border-b border-transparent">
                <button type="button" data-profile-tab="posts" class="relative px-1 pb-2 text-[12px] font-bold transition sm:text-[13px]">Cerita <span data-profile-post-tab-count class="ml-1 rounded-full bg-ink/[0.055] px-1.5 py-0.5 text-[9.5px] text-muted">0</span><span data-profile-post-indicator class="absolute inset-x-0 -bottom-[1px] hidden h-[2.5px] rounded-full bg-iris"></span></button>
                <button type="button" data-profile-tab="likes" class="relative ml-4 px-1 pb-2 text-[12px] font-bold transition sm:text-[13px]">Disukai <span data-profile-like-tab-count class="ml-1 rounded-full bg-ink/[0.055] px-1.5 py-0.5 text-[9.5px] text-muted">0</span><span data-profile-like-indicator class="absolute inset-x-0 -bottom-[1px] hidden h-[2.5px] rounded-full bg-iris"></span></button>
            </div>
            <span data-profile-tab-label class="text-[10px] text-muted/60 sm:text-[10.5px]"></span>
        </div>
        <div data-profile-posts class="space-y-4"></div>
    </div>
</template>

<template data-blade-template="profile-posts-empty">
    <div class="aura-card px-4 py-8 text-center sm:px-6 sm:py-12">
        <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/[0.045] text-muted/60" data-profile-empty-icon></div>
        <h3 data-profile-empty-title class="mt-4 font-display text-xl text-ink sm:text-2xl"></h3>
        <p data-profile-empty-copy class="mx-auto mt-1.5 max-w-sm text-[12px] leading-relaxed text-muted sm:text-[12.5px]"></p>
        <button type="button" data-profile-write class="btn-primary mt-5 hidden">Tulis cerita</button>
        <a href="#/explore" data-profile-explore class="btn-secondary mt-5 hidden">Jelajahi Aura</a>
    </div>
</template>

<template data-blade-template="profile-not-found">
    <div class="aura-card p-8 text-center sm:p-12">
        <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-ink/[0.05] text-muted sm:h-16 sm:w-16">×</div>
        <h2 class="mt-5 font-display text-2xl text-ink sm:text-3xl">Profil tidak ditemukan</h2>
        <p class="mt-2 text-[13px] text-muted">Mungkin orang ini sudah tidak berada di Aura.</p>
        <a href="#/explore?tab=people" class="btn-primary mt-6">Temukan orang lain</a>
    </div>
</template>
