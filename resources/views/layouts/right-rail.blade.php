<template data-blade-template="right-rail">
    <div class="sticky top-8 space-y-4 pb-8">
        <div data-rail-profile></div>
        <div data-rail-trends></div>
        <div data-rail-suggestions></div>
        <footer class="px-2 text-[9.5px] leading-relaxed text-muted/45">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1"><a href="#" class="transition hover:text-ink">Tentang</a><a href="#" class="transition hover:text-ink">Privasi</a><a href="#" class="transition hover:text-ink">Panduan</a><a href="#" class="transition hover:text-ink">Bantuan</a></div>
            <p class="mt-2">© {{ date('Y') }} Aura · Ruang untuk cerita yang berarti.</p>
        </footer>
    </div>
</template>
