import { api } from '../../core/api';
import { upsertPost } from '../../core/data';

/**
 * Persist an edit and keep the shared cache in sync.
 * Returns the merged post so callers can refresh their local copy.
 */
export async function updatePost(post, payload) {
    const response = await api.posts.update(post.id, payload);
    const updated = {
        ...post,
        ...(response?.data || {}),
        ...payload,
    };

    upsertPost(updated);
    return updated;
}
