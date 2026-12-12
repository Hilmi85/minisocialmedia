<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#fffced">
    <meta name="description" content="Aura — ruang tenang untuk berbagi cerita, menemukan orang, dan membangun koneksi yang terasa nyata.">
    <title>@yield('title', 'Aura — Ruangmu')</title>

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

    @vite(['resources/css/app.css', 'resources/js/app-runtime.js'])
</head>
<body
    class="min-h-[100dvh] overflow-x-hidden bg-canvas text-ink"
    data-login-url="{{ route('login') }}"
>
    <div class="aurora">
        <div class="aurora-blob aurora-blob-a"></div>
        <div class="aurora-blob aurora-blob-b"></div>
        <div class="aurora-blob aurora-blob-c"></div>
    </div>

    @yield('app-content')

    @include('layouts.footer')

    <div id="modal-root"></div>
    <div id="toast-root" class="pointer-events-none fixed inset-x-0 top-4 z-[120] flex flex-col items-center gap-2 px-4 sm:left-auto sm:right-6 sm:top-6 sm:items-end sm:px-0"></div>

    {{-- Boot splash --}}
    <div id="boot-splash" class="boot-splash">
        <div class="flex flex-col items-center gap-6">
            <div class="boot-mark relative">
                <div class="absolute inset-0 scale-125 rounded-[26px] bg-iris/10 blur-2xl"></div>
                <div class="relative flex h-[72px] w-[72px] items-center justify-center rounded-[22px] bg-ink text-canvas shadow-soft">
                    <svg viewBox="0 0 24 24" fill="none" class="h-9 w-9" aria-hidden="true">
                        <path d="M12 3.5c4.1 0 7.5 3.3 7.5 7.4S16.1 18.3 12 18.3c-2 0-3.8-.8-5.1-2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
                        <circle cx="13.6" cy="10.9" r="2.5" fill="currentColor"/>
                    </svg>
                </div>
            </div>
            <div class="text-center">
                <p class="font-display text-[28px] leading-none text-ink">aura<span class="text-coral">.</span></p>
                <p class="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted/70">Menyiapkan ruangmu</p>
            </div>
            <div class="h-1 w-32 overflow-hidden rounded-full bg-line/10">
                <div class="h-full w-1/2 animate-shimmer rounded-full bg-iris/70"></div>
            </div>
        </div>
    </div>
</body>
</html>
