import { data } from '../../core/data';
import { avatar } from '../../ui/avatar';
import { icon } from '../../ui/icons';
import { escapeHtml } from '../../core/format';
import { emit } from '../../core/events';

export function createPeopleStrip() {
    const currentUser = data.user;
    const people = data.users
        .filter((user) => Number(user.id) !== Number(currentUser?.id))
        .slice(0, 12);

    const element = document.createElement('section');
    element.className = 'relative';

    element.innerHTML = `
        <div class="mb-3 hidden items-center justify-between px-1 sm:flex">
            <div class="flex items-center gap-2">
                <h2 class="text-[12px] font-bold uppercase tracking-[0.15em] text-muted">Orang di sekitarmu</h2>
                <span class="rounded-full bg-ink/[0.05] px-1.5 py-0.5 text-[9px] font-bold text-muted/60">${people.length + 1}</span>
            </div>
            <a href="#/explore?tab=people" class="inline-flex items-center gap-1 text-[10.5px] font-bold text-iris transition hover:gap-1.5">
                Lihat semua ${icon('arrowRight', 'h-3 w-3')}
            </a>
        </div>
        <div class="mask-fade-x -mx-1 flex gap-3 overflow-x-auto px-1 pb-2 no-scrollbar sm:gap-4">
            <button type="button" data-strip-compose class="group flex w-[74px] shrink-0 flex-col items-center gap-2">
                <span class="relative">
                    <span class="block rounded-full p-[3px] auth-ring transition-transform duration-300 group-hover:scale-105">
                        ${avatar(currentUser, { size: 'story' })}
                    </span>
                    <span class="theme-badge-azure absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-canvas shadow-sm">
                        ${icon('plus', 'h-3 w-3', 2.4)}
                    </span>
                </span>
                <span class="w-full truncate text-center text-[10.5px] font-semibold text-ink">Ceritamu</span>
            </button>

            ${people.map((user) => `
                <a href="#/profile/${user.id}" class="group flex w-[74px] shrink-0 flex-col items-center gap-2">
                    <span class="relative rounded-full p-[3px] auth-ring transition-transform duration-300 group-hover:scale-105">
                        ${avatar(user, { size: 'story' })}
                    </span>
                    <span class="w-full truncate text-center text-[10.5px] font-medium text-muted transition group-hover:text-ink">${escapeHtml(String(user.name).split(' ')[0])}</span>
                </a>
            `).join('')}

            <a href="#/explore?tab=people" class="group flex w-[66px] shrink-0 flex-col items-center gap-2">
                <span class="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-line/20 bg-surface/40 text-muted transition-all duration-300 group-hover:border-iris/40 group-hover:bg-iris/[0.06] group-hover:text-iris">
                    ${icon('compass', 'h-5 w-5')}
                </span>
                <span class="w-full truncate text-center text-[10.5px] font-medium text-muted group-hover:text-ink">Lebih banyak</span>
            </a>
        </div>
    `;

    element.querySelector('[data-strip-compose]')?.addEventListener('click', () => {
        emit('composer:focus', { prefill: '' });
    });

    return element;
}
