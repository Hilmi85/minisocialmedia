@extends('layouts.app')

@section('title', 'Aura — Ruangmu')

@section('app-content')
    <div class="relative min-h-[100dvh]">
        @include('layouts.navbar')
        @include('layouts.header')

        <div data-demo-exit-banner class="hidden px-3 pt-3 sm:px-6 lg:pl-[276px]" aria-label="Akses akun demo">
            <div class="mx-auto flex w-full max-w-[1180px] flex-col gap-3 rounded-2xl bg-ink p-3.5 text-canvas sm:flex-row sm:items-center sm:justify-between sm:px-4 lg:px-8">
                <div class="flex min-w-0 items-center gap-3">
                    <span class="shrink-0 rounded-lg bg-[#FEDC3D] px-2 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#111211]">Demo aktif</span>
                    <p class="text-[11.5px] leading-relaxed text-canvas/75 sm:text-[12px]">Anda sedang menjelajahi Aura dengan akun demo.</p>
                </div>
                <button type="button" data-logout class="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#01ABAA] px-3.5 py-2 text-[11px] font-bold text-[#081616] transition hover:bg-[#27C1BE] sm:text-[12px]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3M21 4v16" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    Keluar dari demo
                </button>
            </div>
        </div>

        <div class="lg:pl-[276px]">
            <div class="mx-auto flex w-full max-w-[1180px] justify-center gap-8 px-3 pb-28 pt-4 sm:px-6 sm:pb-32 sm:pt-5 lg:px-8 lg:pb-14 lg:pt-8">
                <main id="view" class="min-w-0 w-full max-w-[720px] flex-1" aria-live="polite"></main>
                <aside id="right-rail" class="hidden w-[336px] shrink-0 min-[1440px]:block" aria-label="Sorotan komunitas"></aside>
            </div>
        </div>

        <div class="hidden" aria-hidden="true">
            @include('posts.index')
            @include('posts.card')
            @include('posts.create')
            @include('posts.edit')
            @include('posts.delete')
            @include('comments.index')
            @include('comments.delete')
            @include('likes.index')
            @include('explore.index')
            @include('messages.index')
            @include('activity.index')
            @include('bookmarks.index')
            @include('profile.index')
            @include('search.index')
            @include('layouts.right-rail')
        </div>
    </div>
@endsection
