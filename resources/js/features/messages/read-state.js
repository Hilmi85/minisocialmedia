/**
 * Lightweight, client-side read tracking for conversations.
 *
 * The API does not expose a read receipt yet, so Aura remembers the last time
 * you opened a thread. A thread counts as unread when the latest message came
 * from the other person and arrived after that moment.
 */
const STORAGE_KEY = 'aura.messages.seen';

function readSeen() {
    try {
        const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
        return {};
    }
}

function timestamp(input) {
    const date = new Date(String(input || '').replace(' ', 'T'));
    return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

export function markConversationSeen(userId) {
    if (!userId) return;

    const seen = readSeen();
    seen[String(userId)] = Date.now();

    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seen));
    } catch {
        /* storage may be unavailable in private mode */
    }
}

export function isConversationUnread(conversation, currentUserId) {
    const last = conversation?.last_message;
    if (!last || Number(last.receiver_id) !== Number(currentUserId)) return false;

    const seenAt = Number(readSeen()[String(conversation.user?.id)] || 0);
    return timestamp(last.created_at) > seenAt;
}

export function unreadConversationCount(conversations, currentUserId) {
    return (conversations || []).filter((conversation) =>
        isConversationUnread(conversation, currentUserId)
    ).length;
}
