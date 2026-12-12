const KEY = 'aura.activity.seen';

export function getActivityItems(posts = [], user = null) {
    if (!user) return [];

    const ownPosts = posts.filter((post) => Number(post.user_id) === Number(user.id));
    const items = [];

    ownPosts.forEach((post) => {
        (post.likes || []).forEach((like) => {
            if (Number(like.user_id) === Number(user.id)) return;

            items.push({
                id: `like-${like.id}`,
                type: 'like',
                actor: like.user,
                post,
                at: like.created_at,
            });
        });

        (post.comments || []).forEach((comment) => {
            if (Number(comment.user_id) === Number(user.id)) return;

            items.push({
                id: `comment-${comment.id}`,
                type: 'comment',
                actor: comment.user,
                post,
                comment,
                at: comment.created_at,
            });
        });
    });

    return items
        .filter((item) => item.actor)
        .sort((a, b) => {
            const left = new Date(String(a.at).replace(' ', 'T')).getTime() || 0;
            const right = new Date(String(b.at).replace(' ', 'T')).getTime() || 0;
            return right - left;
        });
}

export function getSeenAt() {
    try {
        return Number(localStorage.getItem(KEY)) || 0;
    } catch {
        return 0;
    }
}

export function markActivitySeen(timestamp = Date.now()) {
    try {
        localStorage.setItem(KEY, String(timestamp));
    } catch {
        /* ignore */
    }
}

export function unseenActivityCount(posts = [], user = null) {
    const seen = getSeenAt();

    return getActivityItems(posts, user).filter((item) => {
        const time = new Date(String(item.at).replace(' ', 'T')).getTime() || 0;
        return time > seen;
    }).length;
}

export function summarize(postId) {
    return postId;
}
