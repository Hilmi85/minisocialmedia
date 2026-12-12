export function postSkeleton() {
    return `
        <div class="aura-card p-5 sm:p-6">
            <div class="flex items-center gap-3">
                <div class="skeleton h-11 w-11 rounded-full"></div>
                <div class="flex-1 space-y-2">
                    <div class="skeleton h-3.5 w-32"></div>
                    <div class="skeleton h-3 w-24"></div>
                </div>
                <div class="skeleton h-8 w-8 rounded-full"></div>
            </div>
            <div class="mt-5 space-y-2.5">
                <div class="skeleton h-4 w-full"></div>
                <div class="skeleton h-4 w-[92%]"></div>
                <div class="skeleton h-4 w-[64%]"></div>
            </div>
            <div class="skeleton mt-5 h-56 w-full rounded-2xl"></div>
            <div class="mt-5 flex items-center gap-3">
                <div class="skeleton h-9 w-20 rounded-full"></div>
                <div class="skeleton h-9 w-20 rounded-full"></div>
                <div class="skeleton ml-auto h-9 w-9 rounded-full"></div>
            </div>
        </div>
    `;
}

export function feedSkeleton(count = 3) {
    return `<div class="space-y-4">${Array.from({ length: count }, postSkeleton).join('')}</div>`;
}

export function conversationSkeleton(rows = 5) {
    return Array.from({ length: rows }, () => `
        <div class="flex items-center gap-3 px-3 py-3.5">
            <div class="skeleton h-11 w-11 rounded-full"></div>
            <div class="flex-1 space-y-2">
                <div class="skeleton h-3.5 w-28"></div>
                <div class="skeleton h-3 w-40"></div>
            </div>
        </div>
    `).join('');
}

export function profileSkeleton() {
    return `
        <div class="aura-card overflow-hidden">
            <div class="skeleton h-40 w-full rounded-none sm:h-52"></div>
            <div class="px-5 pb-6 sm:px-8">
                <div class="-mt-10 flex items-end justify-between">
                    <div class="skeleton h-24 w-24 rounded-full border-4 border-surface"></div>
                    <div class="skeleton h-10 w-32 rounded-full"></div>
                </div>
                <div class="mt-5 space-y-3">
                    <div class="skeleton h-6 w-44"></div>
                    <div class="skeleton h-3.5 w-28"></div>
                    <div class="skeleton h-3.5 w-full max-w-md"></div>
                </div>
            </div>
        </div>
    `;
}
