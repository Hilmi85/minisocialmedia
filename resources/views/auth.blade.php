<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#fffced">
    <meta name="description" content="Aura — ruang tenang untuk berbagi cerita, menemukan orang, dan membangun koneksi yang terasa nyata.">
    <title>Aura — Ruang untuk cerita yang berarti</title>

    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='48' y2='48'%3E%3Cstop stop-color='%23FEDC3D'/%3E%3Cstop offset='1' stop-color='%23FEA680'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='48' height='48' rx='14' fill='url(%23g)'/%3E%3Cpath d='M24 11.5c7 0 12.5 5.4 12.5 12.2S31 36 24 36c-3.3 0-6.3-1.2-8.5-3.3' stroke='%23000000' stroke-width='3.2' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='26.5' cy='23.5' r='4.1' fill='%23000000'/%3E%3C/svg%3E">

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=inter:400,500,600,700,800" rel="stylesheet">

    <script>
        try {
            const stored = localStorage.getItem('aura.theme');
            const dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (dark) document.documentElement.classList.add('dark');
        } catch (e) {}
    </script>

    @vite(['resources/css/app.css', 'resources/js/auth.js'])
</head>
<body
    class="min-h-[100dvh] overflow-x-hidden bg-canvas text-ink"
    data-auth-mode="{{ $authMode }}"
    data-login-url="{{ route('login') }}"
    data-register-url="{{ route('register') }}"
    data-demo-url="{{ route('demo') }}"
    data-app-url="{{ route('app') }}#/feed"
>
    <div class="aurora">
        <div class="aurora-blob aurora-blob-a"></div>
        <div class="aurora-blob aurora-blob-b"></div>
        <div class="aurora-blob aurora-blob-c"></div>
    </div>

    <div class="relative flex min-h-[100dvh]">
        {{-- Storytelling panel -------------------------------------------------- --}}
        <section class="auth-hero-mesh relative hidden w-[54%] flex-col overflow-hidden border-r border-line/10 lg:flex xl:w-[56%]">
            <div class="grain pointer-events-none absolute inset-0"></div>

            <header class="relative z-10 flex items-center justify-between px-12 pt-10 xl:px-16">
                <a href="/" class="group inline-flex items-center gap-3" aria-label="Aura">
                    <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-canvas shadow-soft">
                        <svg viewBox="0 0 24 24" fill="none" class="h-6 w-6" aria-hidden="true">
                            <path d="M12 3.5c4.1 0 7.5 3.3 7.5 7.4S16.1 18.3 12 18.3c-2 0-3.8-.8-5.1-2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
                            <circle cx="13.6" cy="10.9" r="2.5" fill="currentColor"/>
                        </svg>
                    </span>
                    <span class="font-display text-[30px] tracking-tight text-ink">aura<span class="text-coral">.</span></span>
                </a>

                <span class="inline-flex items-center gap-2 rounded-full border border-line/10 bg-white/40 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60 backdrop-blur-xl dark:bg-white/[0.06]">
                    <span class="relative flex h-1.5 w-1.5">
                        <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-iris"></span>
                    </span>
                    Ruang baru · 2026
                </span>
            </header>

            <div class="relative z-10 flex flex-1 flex-col justify-center px-12 py-10 xl:px-16">
                <div class="max-w-[560px]">
                    <p class="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-iris">
                        <span class="h-px w-8 bg-iris/50"></span>
                        Sebuah tempat untuk bernapas
                    </p>

                    <h1 class="text-balance text-[54px] font-semibold leading-[0.98] tracking-[-0.045em] text-ink xl:text-[66px]">
                        Ruang tenang
                        untuk
                        <span class="font-display font-normal italic tracking-normal text-iris">pikiran</span>
                        yang ramai.
                    </h1>

                    <p class="mt-7 max-w-[440px] text-pretty text-[15.5px] leading-relaxed text-ink/65">
                        Bagikan momen kecil, mulai percakapan yang berarti, dan temukan orang-orang
                        yang membuat harimu terasa sedikit lebih hidup.
                    </p>

                    <div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <div class="flex -space-x-2.5">
                            <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#01ABAA] text-[10px] font-bold text-ink shadow-sm">SM</span>
                            <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#FEDC3D] text-[10px] font-bold text-ink shadow-sm">AR</span>
                            <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#FEA680] text-[10px] font-bold text-ink shadow-sm">DK</span>
                            <span class="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-ink text-[10px] font-bold text-canvas shadow-sm">+2k</span>
                        </div>
                        <p class="text-[12.5px] font-medium leading-tight text-ink/60">
                            <span class="font-bold text-ink">2.400+ cerita</span> dibagikan dengan tenang<br>
                            minggu ini di Aura.
                        </p>
                    </div>
                </div>

                {{-- Floating preview cards --}}
                <div class="pointer-events-none relative mt-14 h-[210px] max-w-[560px]">
                    <div class="floating-note absolute left-0 top-0 w-[318px] -rotate-2 animate-float rounded-3xl border border-white/50 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.07]" style="animation-delay: -2s">
                        <div class="flex items-center gap-2.5">
                            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[#006C6B] text-[11px] font-bold text-white">SM</span>
                            <div class="min-w-0 flex-1">
                                <p class="text-[12px] font-bold text-ink">Sarah Maharani</p>
                                <p class="text-[10px] text-ink/45">@sarahm · 2 mnt</p>
                            </div>
                            <span class="text-ink/25">•••</span>
                        </div>
                        <p class="mt-3 text-[12.5px] leading-relaxed text-ink/75">
                            Kopi, senja, dan satu cerita yang belum selesai. Kadang hal kecil memang cukup. ☕
                        </p>
                        <div class="mt-3 flex items-center gap-4 text-[11px] font-semibold text-ink/45">
                            <span class="inline-flex items-center gap-1 text-coral">
                                <svg viewBox="0 0 24 24" fill="currentColor" class="h-3.5 w-3.5"><path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8a5.2 5.2 0 0 0 0-7.4Z"/></svg>
                                128
                            </span>
                            <span>24 komentar</span>
                        </div>
                    </div>

                    <div class="floating-note absolute -right-2 top-16 w-[270px] rotate-3 animate-float rounded-3xl border border-white/50 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.08]" style="animation-delay: -6s">
                        <div class="flex items-center gap-2.5">
                            <span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#9A4E33] text-[10px] font-bold text-white">AR</span>
                            <div>
                                <p class="text-[11.5px] font-bold text-ink">Arka Rendra</p>
                                <p class="text-[9.5px] text-ink/45">Pesan baru</p>
                            </div>
                            <span class="ml-auto flex h-2 w-2 rounded-full bg-coral"></span>
                        </div>
                        <p class="mt-2.5 rounded-2xl rounded-tl-md bg-ink/[0.055] px-3 py-2 text-[11.5px] leading-relaxed text-ink/70">
                            Idemu tadi brilian. Ayo kita mulai akhir pekan ini?
                        </p>
                        <div class="mt-2.5 flex items-center justify-end gap-1 text-[10px] font-semibold text-iris">
                            Balas
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3 w-3"><path d="M4 12h16M14 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                    </div>

                    <div class="absolute bottom-0 left-8 flex items-center gap-3 rounded-2xl border border-white/50 bg-white/55 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
                        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-mint/15 text-mint-deep dark:text-mint">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4"><path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8a5.2 5.2 0 0 0 0-7.4Z" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </span>
                        <div>
                            <p class="text-[11px] font-bold text-ink">Tanpa algoritma yang berisik</p>
                            <p class="text-[10px] text-ink/50">Hanya cerita dari orang yang kamu pilih.</p>
                        </div>
                    </div>
                </div>
            </div>

            <footer class="relative z-10 flex items-center justify-between px-12 pb-9 text-[11px] font-medium text-ink/45 xl:px-16">
                <span>© 2026 Aura. Dibuat oleh ILHAM HILMI HILMAWAN.</span>
                <div class="flex items-center gap-5">
                    <a href="#" class="transition hover:text-ink">Privasi</a>
                    <a href="#" class="transition hover:text-ink">Ketentuan</a>
                </div>
            </footer>
        </section>

        {{-- Auth panel ---------------------------------------------------------- --}}
        <section class="relative flex flex-1 items-center justify-center px-5 py-8 sm:px-10 lg:px-14">
            <div class="pointer-events-none absolute right-5 top-5 z-30 flex items-center gap-1.5 sm:right-8 sm:top-7">
                <button type="button" data-theme-toggle data-theme-icon-only="true" class="icon-btn pointer-events-auto border border-line/10 bg-surface/60 backdrop-blur" aria-label="Ganti tema"></button>
            </div>

            <div class="w-full max-w-[420px] animate-fade-up">
                <div class="mb-9 flex items-center justify-between lg:hidden">
                    <a href="/" class="inline-flex items-center gap-2.5" aria-label="Aura">
                        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-canvas shadow-soft">
                            <svg viewBox="0 0 24 24" fill="none" class="h-5 w-5" aria-hidden="true">
                                <path d="M12 3.5c4.1 0 7.5 3.3 7.5 7.4S16.1 18.3 12 18.3c-2 0-3.8-.8-5.1-2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
                                <circle cx="13.6" cy="10.9" r="2.5" fill="currentColor"/>
                            </svg>
                        </span>
                        <span class="font-display text-2xl">aura<span class="text-coral">.</span></span>
                    </a>
                </div>

                <div class="mb-8">
                    <p class="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-iris">Selamat datang di Aura</p>
                    <h2 data-auth-heading class="text-balance font-display text-[40px] leading-[1.04] tracking-tight text-ink sm:text-[44px]">
                        Senang melihatmu lagi.
                    </h2>
                    <p data-auth-subheading class="mt-3 text-[13.5px] leading-relaxed text-muted">
                        Masuk untuk melanjutkan percakapan dan cerita yang tertunda.
                    </p>
                </div>

                <div data-auth-error class="mb-5 hidden items-start gap-3 rounded-2xl border border-coral/20 bg-coral/[0.07] p-3.5 text-[12.5px] leading-relaxed text-coral-deep dark:text-coral" role="alert">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="mt-0.5 h-4 w-4 shrink-0"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16.3v.2" stroke-linecap="round"/></svg>
                    <p data-auth-error-text></p>
                </div>

                <div class="segmented mb-7 w-full p-1.5" role="tablist" aria-label="Pilih masuk atau daftar">
                    <button type="button" data-auth-tab="login" class="is-active flex-1 !py-2.5" role="tab" aria-selected="true">Masuk</button>
                    <button type="button" data-auth-tab="register" class="flex-1 !py-2.5" role="tab" aria-selected="false">Buat akun</button>
                </div>

                {{-- Login ------------------------------------------------------- --}}
                <form data-auth-form="login" class="space-y-4" novalidate>
                    <div>
                        <label class="field-label" for="login-email">Alamat email</label>
                        <div class="auth-input-wrap relative">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="auth-input-icon pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted/60 transition-colors"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <input id="login-email" name="email" type="email" autocomplete="email" class="input input-icon" placeholder="namamu@email.com" required>
                        </div>
                        <p data-field-error="email" class="mt-1.5 hidden text-[11.5px] font-medium text-coral"></p>
                    </div>

                    <div>
                        <div class="mb-2 flex items-center justify-between">
                            <label class="field-label !mb-0" for="login-password">Kata sandi</label>
                            <button type="button" data-forgot class="text-[11.5px] font-semibold text-muted transition hover:text-iris">Lupa sandi?</button>
                        </div>
                        <div class="auth-input-wrap relative">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="auth-input-icon pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted/60 transition-colors"><rect x="4.5" y="10" width="15" height="10.5" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke-linecap="round"/></svg>
                            <input id="login-password" name="password" type="password" autocomplete="current-password" class="input input-icon pr-12" placeholder="••••••••" required>
                            <button type="button" data-toggle-password="login-password" class="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-muted transition hover:bg-ink/5 hover:text-ink" aria-label="Tampilkan kata sandi">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-[18px] w-[18px]"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>
                            </button>
                        </div>
                        <p data-field-error="password" class="mt-1.5 hidden text-[11.5px] font-medium text-coral"></p>
                    </div>

                    <label class="flex cursor-pointer items-center gap-2.5 pt-1 text-[12.5px] text-muted">
                        <input type="checkbox" name="remember" checked class="h-4 w-4 rounded border-line/20 text-iris focus:ring-iris/30">
                        Tetap masuk di perangkat ini
                    </label>

                    <button type="submit" data-submit class="btn-primary group mt-2 w-full !py-3.5 text-[14px]">
                        <span data-submit-label>Masuk ke Aura</span>
                        <span data-submit-spinner class="hidden h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"><path d="M4 12h16M14 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                </form>

                {{-- Register ---------------------------------------------------- --}}
                <form data-auth-form="register" class="hidden space-y-4" novalidate>
                    <div>
                        <label class="field-label" for="register-name">Nama lengkap</label>
                        <div class="auth-input-wrap relative">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="auth-input-icon pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted/60 transition-colors"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0" stroke-linecap="round"/></svg>
                            <input id="register-name" name="name" type="text" autocomplete="name" class="input input-icon" placeholder="Nama yang ingin kamu pakai" required>
                        </div>
                        <p data-field-error="name" class="mt-1.5 hidden text-[11.5px] font-medium text-coral"></p>
                    </div>

                    <div>
                        <label class="field-label" for="register-email">Alamat email</label>
                        <div class="auth-input-wrap relative">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="auth-input-icon pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted/60 transition-colors"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <input id="register-email" name="email" type="email" autocomplete="email" class="input input-icon" placeholder="namamu@email.com" required>
                        </div>
                        <p data-field-error="email" class="mt-1.5 hidden text-[11.5px] font-medium text-coral"></p>
                    </div>

                    <div class="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label class="field-label" for="register-password">Kata sandi</label>
                            <div class="auth-input-wrap relative">
                                <input id="register-password" name="password" type="password" autocomplete="new-password" class="input pr-11" placeholder="Min. 6 karakter" required>
                                <button type="button" data-toggle-password="register-password" class="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-muted transition hover:bg-ink/5 hover:text-ink" aria-label="Tampilkan kata sandi">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-[18px] w-[18px]"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>
                                </button>
                            </div>
                            <div class="mt-2 flex items-center gap-2">
                                <div class="strength-track">
                                    <div data-strength-fill class="strength-fill w-0 bg-coral"></div>
                                </div>
                                <span data-strength-label class="w-10 shrink-0 text-right text-[10px] font-semibold uppercase tracking-wide text-muted">—</span>
                            </div>
                            <p data-field-error="password" class="mt-1.5 hidden text-[11.5px] font-medium text-coral"></p>
                        </div>
                        <div>
                            <label class="field-label" for="register-password-confirmation">Ulangi sandi</label>
                            <input id="register-password-confirmation" name="password_confirmation" type="password" autocomplete="new-password" class="input" placeholder="Ulangi kata sandi" required>
                            <p data-field-error="password_confirmation" class="mt-1.5 hidden text-[11.5px] font-medium text-coral"></p>
                        </div>
                    </div>

                    <label class="flex cursor-pointer items-start gap-2.5 pt-0.5 text-[12px] leading-relaxed text-muted">
                        <input type="checkbox" name="terms" class="mt-0.5 h-4 w-4 rounded border-line/20 text-iris focus:ring-iris/30">
                        <span>Saya setuju dengan <a href="#" class="font-semibold text-ink underline decoration-line/40 underline-offset-2">Ketentuan</a> dan <a href="#" class="font-semibold text-ink underline decoration-line/40 underline-offset-2">Kebijakan Privasi</a> Aura.</span>
                    </label>

                    <button type="submit" data-submit class="btn-primary group mt-2 w-full !py-3.5 text-[14px]">
                        <span data-submit-label>Buat akun ku</span>
                        <span data-submit-spinner class="hidden h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"><path d="M4 12h16M14 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                </form>

                <div class="my-6 flex items-center gap-3">
                    <span class="h-px flex-1 bg-line/10"></span>
                    <span class="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted/60">atau</span>
                    <span class="h-px flex-1 bg-line/10"></span>
                </div>

                <button type="button" data-demo class="group flex w-full items-center gap-3 rounded-2xl border border-line/10 bg-surface/55 p-3.5 text-left backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-iris/25 hover:bg-surface hover:shadow-soft">
                    <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-iris/10 text-iris">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4zM18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </span>
                    <span class="min-w-0 flex-1">
                        <span class="block text-[12.5px] font-bold text-ink">Jelajahi dengan akun demo</span>
                        <span class="block text-[11px] text-muted">demo@aura.app · password</span>
                    </span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1"><path d="M4 12h16M14 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>

                <p class="mt-7 text-center text-[11.5px] leading-relaxed text-muted/70">
                    Dengan melanjutkan, kamu bergabung dengan komunitas yang saling menjaga.
                    <span class="block">Aura tidak menjual datamu. Tidak pernah.</span>
                </p>
            </div>
        </section>
    </div>

    <div id="toast-root" class="pointer-events-none fixed inset-x-0 top-4 z-[120] flex flex-col items-center gap-2 px-4 sm:left-auto sm:right-6 sm:top-6 sm:items-end sm:px-0"></div>
</body>
</html>
