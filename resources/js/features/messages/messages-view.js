import { data, setConversations } from '../../core/data';
import { api } from '../../core/api';
import { avatar, userHandle } from '../../ui/avatar';
import { icon } from '../../ui/icons';
import { escapeHtml, firstName, handleOf } from '../../core/format';
import { clockTime, dayLabel, fullTimestamp, timeAgo } from '../../ui/time';
import { navigate, parseRoute } from '../../core/router';
import { openModal } from '../../ui/modal';
import { toast } from '../../ui/toast';
import { emit } from '../../core/events';
import { isConversationUnread, markConversationSeen } from './read-state';
import { renderBladeTemplate } from '../../core/view-templates';

export async function renderMessages(container) {
    const currentUser = data.user;
    const route = parseRoute();
    const routeId = Number(route.params.id) || null;

    let disposed = false;
    let selectedId = routeId;
    let partner = null;
    let messages = [];
    let loadingThread = false;
    let sending = false;
    let inboxQuery = '';
    let pollTimer = null;

    const conversations = () => data.conversations;

    const findConversation = (id) => conversations().find(
        (conversation) => Number(conversation.user?.id) === Number(id)
    );

    const resolvePartner = async (id) => {
        if (!id) return null;

        const fromUsers = data.users.find((user) => Number(user.id) === Number(id));
        if (fromUsers) return fromUsers;

        const fromConversations = findConversation(id)?.user;
        if (fromConversations) return fromConversations;

        try {
            const response = await api.users.show(id);
            return response?.data ?? null;
        } catch {
            return null;
        }
    };

    if (!selectedId && window.matchMedia('(min-width: 1024px)').matches) {
        selectedId = Number(conversations()[0]?.user?.id) || null;
    }

    renderBladeTemplate(container, 'messages-index');
    const messagesHeader = container.querySelector('[data-messages-header]');
    messagesHeader.className = `flex flex-wrap items-end justify-between gap-3 ${selectedId ? 'hidden lg:flex' : ''}`;
    const messagesGrid = container.querySelector('[data-messages-grid]');
    messagesGrid.className = `grid ${selectedId ? 'h-[calc(100dvh-180px)] min-h-[240px] sm:min-h-[360px] lg:h-[calc(100dvh-205px)] lg:min-h-[520px]' : 'h-[calc(100dvh-260px)] min-h-[240px] sm:min-h-[360px] lg:h-[calc(100dvh-205px)] lg:min-h-[480px]'} lg:grid-cols-[318px_minmax(0,1fr)]`;

    const inboxPanel = container.querySelector('[data-inbox-panel]');
    const chatPanel = container.querySelector('[data-chat-panel]');

    const filteredConversations = () => {
        const term = inboxQuery.trim().toLowerCase();
        if (!term) return conversations();
        return conversations().filter((conversation) =>
            String(conversation.user?.name || '').toLowerCase().includes(term)
        );
    };

    const paintInbox = () => {
        if (!inboxPanel || disposed) return;

        const list = filteredConversations();

        inboxPanel.className = `min-h-0 flex-col border-line/10 lg:border-r lg:flex ${
            selectedId ? 'hidden' : 'flex'
        }`;

        inboxPanel.innerHTML = `
            <div class="shrink-0 border-b border-line/[0.08] p-4">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-[13px] font-bold text-ink">Kotak masuk</h2>
                        <p class="mt-0.5 text-[10px] text-muted/60">${conversations().length} percakapan</p>
                    </div>
                    <button type="button" data-inbox-new class="icon-btn-sm border border-line/10 bg-surface/60" aria-label="Pesan baru" title="Pesan baru">
                        ${icon('edit', 'h-3.5 w-3.5')}
                    </button>
                </div>
                <div class="mt-3 flex items-center gap-2 rounded-xl border border-line/10 bg-canvas/50 px-3 py-2 transition focus-within:border-iris/40 focus-within:bg-surface">
                    ${icon('search', 'h-3.5 w-3.5 shrink-0 text-muted/60')}
                    <input data-inbox-search type="search" value="${escapeHtml(inboxQuery)}" placeholder="Cari percakapan…" class="w-full bg-transparent text-[11.5px] text-ink outline-none placeholder:text-muted/50" aria-label="Cari percakapan">
                </div>
            </div>

            <div class="flex-1 overflow-y-auto p-2">
                ${list.length ? list.map((conversation) => {
                    const person = conversation.user || { name: 'Anggota Aura', id: 0 };
                    const last = conversation.last_message || {};
                    const active = Number(person.id) === Number(selectedId);
                    const incoming = isConversationUnread(conversation, currentUser.id);

                    return `
                        <button type="button" data-conversation="${person.id}" class="inbox-item ${active ? 'is-active' : ''}">
                            <span class="relative shrink-0">
                                ${avatar(person, { size: 'md' })}
                                ${incoming ? '<span class="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-coral"></span>' : ''}
                            </span>
                            <span class="min-w-0 flex-1">
                                <span class="flex items-baseline justify-between gap-2">
                                    <span class="truncate text-[12.5px] font-semibold ${incoming ? 'text-ink' : 'text-ink/80'}">${escapeHtml(person.name)}</span>
                                    <span class="shrink-0 text-[9.5px] ${incoming ? 'font-semibold text-iris' : 'text-muted/50'}">${timeAgo(last.created_at)}</span>
                                </span>
                                <span class="mt-0.5 block truncate text-[10.5px] ${incoming ? 'font-medium text-ink/65' : 'text-muted/65'}">
                                    ${Number(last.sender_id) === Number(currentUser.id) ? '<span class="text-muted/50">Kamu: </span>' : ''}${escapeHtml(last.message_content || 'Mulai percakapan')}
                                </span>
                            </span>
                        </button>
                    `;
                }).join('') : !conversations().length ? `
                    <div class="flex flex-col items-center px-5 py-12 text-center">
                        <span class="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-iris/10 text-iris">${icon('message', 'h-5 w-5')}</span>
                        <p class="text-[12.5px] font-semibold text-ink">Belum ada percakapan</p>
                        <p class="mt-1 text-[10.5px] leading-relaxed text-muted">Mulai dari profil seseorang, atau tekan pesan baru.</p>
                        <button type="button" data-inbox-new class="btn-primary btn-sm mt-4">Mulai percakapan</button>
                    </div>
                ` : `
                    <div class="px-5 py-12 text-center">
                        <p class="text-[12px] font-semibold text-ink">Tidak ditemukan</p>
                        <p class="mt-1 text-[10.5px] text-muted">Coba nama lain.</p>
                    </div>
                `}
            </div>

            <div class="shrink-0 border-t border-line/[0.08] px-4 py-3">
                <p class="flex items-center gap-1.5 text-[9.5px] leading-relaxed text-muted/50">
                    ${icon('lock', 'h-3 w-3 shrink-0')} Percakapan hanya antara kamu dan lawan bicaramu.
                </p>
            </div>
        `;

        inboxPanel.querySelectorAll('[data-conversation]').forEach((button) => {
            button.addEventListener('click', () => navigate(`/messages/${button.dataset.conversation}`));
        });

        inboxPanel.querySelector('[data-inbox-search]')?.addEventListener('input', (event) => {
            inboxQuery = event.target.value;
            paintInbox();

            const search = inboxPanel.querySelector('[data-inbox-search]');
            if (search) {
                search.focus({ preventScroll: true });
                search.setSelectionRange(search.value.length, search.value.length);
            }
        });

        inboxPanel.querySelectorAll('[data-inbox-new]').forEach((button) => {
            button.addEventListener('click', openNewChat);
        });
    };

    const threadMessages = () => messages;

    const paintChat = (options = {}) => {
        if (!chatPanel || disposed) return;

        chatPanel.className = `min-h-0 flex-col lg:flex ${selectedId ? 'flex' : 'hidden'}`;

        if (!selectedId) {
            chatPanel.innerHTML = `
                <div class="relative flex h-full flex-col items-center justify-center overflow-hidden px-8 py-14 text-center">
                    <div class="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/10 blur-3xl"></div>
                    <div class="absolute right-12 top-12 h-2 w-2 rounded-full bg-coral/40"></div>
                    <div class="absolute bottom-16 left-14 h-1.5 w-1.5 rounded-full bg-iris/40"></div>
                    <div class="relative flex h-20 w-20 items-center justify-center rounded-[28px] border border-line/10 bg-surface/75 text-iris shadow-soft backdrop-blur">
                        ${icon('message', 'h-9 w-9')}
                    </div>
                    <h3 class="relative mt-5 font-display text-[28px] leading-tight text-ink">Pilih percakapan</h3>
                    <p class="relative mt-2 max-w-xs text-[12.5px] leading-relaxed text-muted">
                        Setiap percakapan punya ruangnya sendiri. Pilih satu di samping, atau mulai yang baru.
                    </p>
                    <button type="button" data-empty-new class="btn-primary btn-sm relative mt-5">${icon('plus', 'h-3.5 w-3.5')} Mulai percakapan</button>
                </div>
            `;

            chatPanel.querySelector('[data-empty-new]')?.addEventListener('click', openNewChat);
            return;
        }

        if (loadingThread) {
            chatPanel.innerHTML = `
                <div class="flex h-full flex-col">
                    <div class="flex items-center gap-3 border-b border-line/[0.08] px-5 py-4">
                        <div class="skeleton h-10 w-10 rounded-full"></div>
                        <div class="space-y-2"><div class="skeleton h-3.5 w-32"></div><div class="skeleton h-2.5 w-20"></div></div>
                    </div>
                    <div class="flex-1 space-y-4 overflow-hidden p-5">
                        <div class="skeleton h-10 w-48 rounded-2xl"></div>
                        <div class="ml-auto skeleton h-12 w-56 rounded-2xl"></div>
                        <div class="skeleton h-14 w-64 rounded-2xl"></div>
                        <div class="ml-auto skeleton h-10 w-40 rounded-2xl"></div>
                    </div>
                </div>
            `;
            return;
        }

        const person = partner || findConversation(selectedId)?.user;

        if (!person) {
            chatPanel.innerHTML = `
                <div class="flex h-full flex-col items-center justify-center px-8 text-center">
                    <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/[0.05] text-muted">${icon('user', 'h-6 w-6')}</span>
                    <p class="mt-4 text-[13px] font-semibold text-ink">Percakapan tidak ditemukan</p>
                    <a href="#/messages" class="btn-secondary btn-sm mt-4">Kembali ke kotak masuk</a>
                </div>
            `;
            return;
        }

        const draft = options.draft ?? '';

        chatPanel.innerHTML = `
            <div class="flex h-full min-h-0 flex-col">
                <header class="flex shrink-0 items-center gap-3 border-b border-line/[0.08] px-3 py-3 sm:px-5 sm:py-4">
                    <button type="button" data-chat-back class="icon-btn -ml-1 lg:hidden" aria-label="Kembali ke kotak masuk">
                        ${icon('arrowLeft', 'h-5 w-5')}
                    </button>
                    <a href="#/profile/${person.id}" class="shrink-0" aria-label="Lihat profil ${escapeHtml(person.name)}">
                        ${avatar(person, { size: 'md' })}
                    </a>
                    <div class="min-w-0 flex-1">
                        <a href="#/profile/${person.id}" class="block truncate text-[13.5px] font-bold text-ink transition hover:text-iris">${escapeHtml(person.name)}</a>
                        <p class="flex items-center gap-1.5 truncate text-[10px] text-muted/65">
                            ${icon('lock', 'h-2.5 w-2.5')} ${escapeHtml(userHandle(person))} · pesan pribadi
                        </p>
                    </div>
                    <a href="#/profile/${person.id}" class="icon-btn" aria-label="Buka profil" title="Buka profil">${icon('user', 'h-[18px] w-[18px]')}</a>
                    <button type="button" data-chat-refresh class="icon-btn" aria-label="Muat ulang percakapan" title="Muat ulang">${icon('refresh', 'h-[18px] w-[18px]')}</button>
                </header>

                <div data-chat-messages class="flex-1 overflow-y-auto bg-canvas/25 px-3 py-5 sm:px-5">
                    ${messages.length ? buildMessages() : `
                        <div class="flex h-full flex-col items-center justify-center px-6 text-center">
                            <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface/70 text-iris shadow-sm">${icon('sparkles', 'h-6 w-6')}</span>
                            <p class="mt-3 font-display text-[22px] text-ink">Ini awal percakapanmu.</p>
                            <p class="mt-1 max-w-xs text-[11.5px] leading-relaxed text-muted">Sapa ${escapeHtml(firstName(person.name))} dengan sesuatu yang hangat. Tidak perlu sempurna.</p>
                        </div>
                    `}
                </div>

                <div class="shrink-0 border-t border-line/[0.08] bg-surface/55 p-3 backdrop-blur sm:p-4">
                    <form data-message-form class="flex items-end gap-2 rounded-2xl border border-line/15 bg-surface/80 p-1.5 pl-3.5 transition focus-within:border-iris/45 focus-within:ring-4 focus-within:ring-iris/10">
                        <textarea data-message-input rows="1" maxlength="255" placeholder="Tulis pesan untuk ${escapeHtml(firstName(person.name))}…" class="max-h-28 min-h-[38px] flex-1 resize-none bg-transparent py-2 text-[13px] leading-relaxed text-ink outline-none placeholder:text-muted/50">${escapeHtml(draft)}</textarea>
                        <div class="flex items-center gap-1 pb-0.5 pr-0.5">
                            <span data-message-counter class="hidden text-[9px] font-semibold tabular-nums text-muted/50 sm:block"></span>
                            <button type="submit" data-message-send class="button-icon-primary inline-flex h-9 w-9 items-center justify-center rounded-xl transition disabled:opacity-35" aria-label="Kirim pesan">
                                ${icon('send', 'h-4 w-4')}
                            </button>
                        </div>
                    </form>
                    <p class="mt-1.5 px-1 text-[9px] text-muted/45">Enter untuk mengirim · Shift + Enter untuk baris baru</p>
                </div>
            </div>
        `;

        bindChat(person, draft);
        scrollToBottom(false);
    };

    const buildMessages = () => {
        let output = '';
        let lastDay = '';
        let lastSender = null;

        messages.forEach((message) => {
            const label = dayLabel(message.created_at);
            if (label !== lastDay) {
                output += `<div class="my-4 flex items-center gap-3"><span class="h-px flex-1 bg-line/[0.07]"></span><span class="chat-day">${escapeHtml(label)}</span><span class="h-px flex-1 bg-line/[0.07]"></span></div>`;
                lastDay = label;
                lastSender = null;
            }

            const mine = Number(message.sender_id) === Number(currentUser.id);
            const sender = message.sender || (mine ? currentUser : partner);
            const showAvatar = !mine && Number(lastSender) !== Number(message.sender_id);
            const content = escapeHtml(message.message_content || '').replace(/\n/g, '<br>');

            output += `
                <div class="mb-2 flex items-end gap-2 ${mine ? 'justify-end' : 'justify-start'}" title="${escapeHtml(fullTimestamp(message.created_at))}">
                    ${!mine ? `<span class="${showAvatar ? '' : 'w-7'} shrink-0">${showAvatar ? avatar(sender, { size: 'xs' }) : ''}</span>` : ''}
                    <div class="chat-bubble ${mine ? 'chat-bubble-own' : 'chat-bubble-other'}">
                        ${content}
                        <span class="mt-1 block text-right text-[8.5px] ${mine ? 'text-canvas/55' : 'text-muted/50'}">${clockTime(message.created_at)}</span>
                    </div>
                    ${mine ? `<span class="mb-0.5 h-5 w-5 shrink-0">${avatar(currentUser, { size: 'xs', className: 'hidden' })}</span>` : ''}
                </div>
            `;

            lastSender = message.sender_id;
        });

        return output;
    };

    const scrollToBottom = (smooth = true) => {
        const host = chatPanel?.querySelector('[data-chat-messages]');
        if (!host) return;

        window.requestAnimationFrame(() => {
            host.scrollTo({ top: host.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
        });
    };

    const bindChat = (person, draft) => {
        const form = chatPanel.querySelector('[data-message-form]');
        const input = chatPanel.querySelector('[data-message-input]');
        const sendButton = chatPanel.querySelector('[data-message-send]');
        const counter = chatPanel.querySelector('[data-message-counter]');

        chatPanel.querySelector('[data-chat-back]')?.addEventListener('click', () => navigate('/messages'));

        chatPanel.querySelector('[data-chat-refresh]')?.addEventListener('click', async (event) => {
            const button = event.currentTarget;
            const svg = button.querySelector('svg');
            svg?.classList.add('animate-spin-slow');
            await fetchThread(true);
            svg?.classList.remove('animate-spin-slow');
            toast.info('Percakapan diperbarui');
        });

        const paintSendState = () => {
            const length = input.value.length;
            sendButton.disabled = sending || length === 0;
            counter.textContent = length > 200 ? `${length}/255` : '';
            counter.classList.toggle('hidden', length <= 200);

            input.style.height = 'auto';
            input.style.height = `${Math.min(input.scrollHeight, 112)}px`;
        };

        input.addEventListener('input', paintSendState);
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                form.requestSubmit();
            }
        });

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (sending) return;

            const content = input.value.trim();
            if (!content) return;

            sending = true;
            paintSendState();
            sendButton.innerHTML = '<span class="h-4 w-4 animate-spin rounded-full border-2 border-canvas/40 border-t-canvas"></span>';

            try {
                const response = await api.messages.send({
                    receiver_id: person.id,
                    message_content: content,
                });

                const message = response?.data;
                if (!message) throw new Error('Pesan tidak kembali dari server.');

                messages.push(message);
                sendButton.innerHTML = icon('send', 'h-4 w-4');
                sending = false;

                updateConversationCache(person, message);
                paintInbox();
                paintChat();
                window.setTimeout(() => chatPanel.querySelector('[data-message-input]')?.focus({ preventScroll: true }), 120);
            } catch (error) {
                sending = false;
                sendButton.innerHTML = icon('send', 'h-4 w-4');
                paintSendState();
                toast.error('Pesan belum terkirim', error.message);
            }
        });

        paintSendState();
        window.setTimeout(() => input.focus({ preventScroll: true }), 120);
    };

    const updateConversationCache = (person, message) => {
        const rest = conversations().filter((conversation) => Number(conversation.user?.id) !== Number(person.id));
        const next = [
            { user: person, last_message: message, unread: 0 },
            ...rest,
        ];

        setConversations(next);
    };

    const fetchThread = async (silent = false) => {
        if (!selectedId) {
            paintChat();
            return;
        }

        if (!partner) {
            partner = await resolvePartner(selectedId);
            if (disposed) return;
        }

        if (!silent) {
            loadingThread = true;
            paintChat();
            paintInbox();
        }

        try {
            const response = await api.messages.thread(selectedId);
            if (disposed) return;

            const fetched = response?.data ?? [];
            const changed = fetched.length !== messages.length ||
                fetched.at(-1)?.id !== messages.at(-1)?.id;

            messages = fetched;            loadingThread = false;

            if (selectedId) {
                markConversationSeen(selectedId);
                emit('conversations:changed');
            }

            if (!silent || changed) {
                const draft = chatPanel.querySelector('[data-message-input]')?.value || '';
                paintChat({ draft });
                if (changed) scrollToBottom(true);
            }
        } catch (error) {
            loadingThread = false;
            if (!disposed) {
                paintChat();
                if (!silent) toast.error('Percakapan gagal dimuat', error.message);
            }
        }
    };

    const refreshInbox = async () => {
        if (disposed || document.hidden) return;

        try {
            const response = await api.messages.inbox();
            if (disposed) return;
            setConversations(response?.data ?? []);
            paintInbox();

            if (selectedId) {
                await fetchThread(true);
            }
        } catch {
            /* silent background refresh */
        }
    };

    const openNewChat = () => {
        let term = '';

        const modal = openModal({
            title: 'Pesan baru',
            eyebrow: 'Mulai percakapan',
            description: 'Pilih seseorang untuk menyapa. Pesan pertamamu selalu istimewa.',
            size: 'max-w-md',
            content: `
                <div>
                    <div class="flex items-center gap-2 rounded-2xl border border-line/10 bg-canvas/50 px-3.5 py-2.5 focus-within:border-iris/40 focus-within:bg-surface">
                        ${icon('search', 'h-4 w-4 shrink-0 text-muted')}
                        <input data-new-chat-search type="search" placeholder="Cari nama…" class="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-muted/50" autofocus>
                    </div>
                    <div data-new-chat-list class="mt-3 max-h-[46vh] space-y-1 overflow-y-auto pr-1"></div>
                </div>
            `,
            onMount: (backdrop) => {
                const search = backdrop.querySelector('[data-new-chat-search]');
                const list = backdrop.querySelector('[data-new-chat-list]');

                const paintList = () => {
                    const people = data.users.filter((user) => {
                        if (Number(user.id) === Number(currentUser.id)) return false;
                        if (!term) return true;
                        return `${user.name} ${user.email}`.toLowerCase().includes(term.toLowerCase());
                    });

                    if (!people.length) {
                        list.innerHTML = `
                            <div class="py-10 text-center">
                                <p class="text-[12.5px] font-semibold text-ink">Belum ada orang lain</p>
                                <p class="mt-1 text-[11px] text-muted">Ajak temanmu bergabung ke Aura.</p>
                            </div>
                        `;
                        return;
                    }

                    list.innerHTML = people.map((person) => `
                        <button type="button" data-start-chat="${person.id}" class="flex w-full items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition hover:bg-ink/[0.045]">
                            ${avatar(person, { size: 'sm' })}
                            <span class="min-w-0 flex-1">
                                <span class="block truncate text-[12.5px] font-semibold text-ink">${escapeHtml(person.name)}</span>
                                <span class="block truncate text-[10.5px] text-muted">@${escapeHtml(handleOf(person))}${person.posts_count ? ` · ${person.posts_count} cerita` : ''}</span>
                            </span>
                            ${icon('arrowRight', 'h-4 w-4 text-muted/40')}
                        </button>
                    `).join('');

                    list.querySelectorAll('[data-start-chat]').forEach((button) => {
                        button.addEventListener('click', () => {
                            modal.close();
                            navigate(`/messages/${button.dataset.startChat}`);
                        });
                    });
                };

                search?.addEventListener('input', () => {
                    term = search.value;
                    paintList();
                });

                paintList();
                window.setTimeout(() => search?.focus(), 80);
            },
            actions: [{ label: 'Tutup', variant: 'ghost' }],
        });
    };

    container.querySelector('[data-new-chat]')?.addEventListener('click', openNewChat);

    if (selectedId) markConversationSeen(selectedId);

    paintInbox();

    if (selectedId) {
        loadingThread = true;
        paintChat();
        await fetchThread();
    } else {
        paintChat();
    }

    pollTimer = window.setInterval(refreshInbox, 22000);

    return () => {
        disposed = true;
        window.clearInterval(pollTimer);
    };
}
