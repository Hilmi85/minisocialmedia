<template data-blade-template="posts-edit">
    <form data-edit-form class="space-y-4" novalidate>
        <div>
            <div class="mb-2 flex items-center justify-between">
                <label for="edit-post-content" class="field-label !mb-0">Isi cerita</label>
                <span data-edit-counter class="text-[10.5px] font-semibold tabular-nums text-muted/60">0/255</span>
            </div>
            <textarea id="edit-post-content" name="content" rows="4" maxlength="255" class="textarea !bg-canvas/55" placeholder="Tulis sesuatu yang berarti…"></textarea>
            @include('posts.update')
        </div>
        <div>
            <label for="edit-post-image" class="field-label">Tautan gambar <span class="font-normal text-muted/50">(opsional)</span></label>
            <input id="edit-post-image" name="image_url" type="url" class="input !py-3" placeholder="https://…">
            <p class="mt-1.5 text-[10.5px] text-muted/60">Tempel tautan gambar publik. Rasio 16:9 paling nyaman dilihat.</p>
        </div>
        <div data-edit-preview class="hidden overflow-hidden rounded-2xl border border-line/10 bg-canvas/50">
            <img src="" alt="Pratinjau gambar" class="max-h-64 w-full object-cover">
        </div>
    </form>
</template>
