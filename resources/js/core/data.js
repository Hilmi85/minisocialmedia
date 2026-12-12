import { api } from './api';
import { emit } from './events';

/**
 * Shared, in-memory application cache. Views read from here for an instant
 * first paint and features keep it fresh after mutations.
 */
export const data = {
    user: null,
    posts: [],
    users: [],
    conversations: [],
    loaded: {
        posts: false,
        users: false,
        conversations: false,
    },
};

export function setUser(user) {
    data.user = user;
    emit('user:changed', user);
}

export function setPosts(posts) {
    data.posts = Array.isArray(posts) ? posts : [];
    data.loaded.posts = true;
    emit('posts:changed', data.posts);
}

export function setUsers(users) {
    data.users = Array.isArray(users) ? users : [];
    data.loaded.users = true;
    emit('users:changed', data.users);
}

export function setConversations(conversations) {
    data.conversations = Array.isArray(conversations) ? conversations : [];
    data.loaded.conversations = true;
    emit('conversations:changed', data.conversations);
}

export function upsertPost(post, { prepend = false } = {}) {
    if (!post) return;

    const index = data.posts.findIndex((item) => Number(item.id) === Number(post.id));

    if (index >= 0) {
        data.posts[index] = { ...data.posts[index], ...post };
        emit('post:updated', data.posts[index]);
    } else {
        if (prepend) data.posts.unshift(post);
        else data.posts.push(post);
        emit('post:created', post);
    }

    emit('posts:changed', data.posts);
}

export function patchPost(id, patch) {
    const post = data.posts.find((item) => Number(item.id) === Number(id));
    if (!post) return null;

    Object.assign(post, patch);
    emit('post:updated', post);
    return post;
}

export function removePost(id) {
    const index = data.posts.findIndex((item) => Number(item.id) === Number(id));
    if (index === -1) return;

    const [post] = data.posts.splice(index, 1);
    emit('post:deleted', post);
    emit('posts:changed', data.posts);
}

export function getPost(id) {
    return data.posts.find((item) => Number(item.id) === Number(id)) || null;
}

export function getUser(id) {
    if (Number(data.user?.id) === Number(id)) return data.user;
    return data.users.find((item) => Number(item.id) === Number(id)) || null;
}

export function ensureUser(user) {
    if (!user) return null;

    const index = data.users.findIndex((item) => Number(item.id) === Number(user.id));

    if (index >= 0) {
        data.users[index] = { ...data.users[index], ...user };
    } else {
        data.users.push(user);
    }

    emit('users:changed', data.users);
    return user;
}

export async function loadPosts() {
    const response = await api.posts.list();
    setPosts(response?.data ?? []);
    return data.posts;
}

export async function loadUsers(search = '') {
    const response = await api.users.list(search);
    if (!search) setUsers(response?.data ?? []);
    return response?.data ?? [];
}

export async function loadConversations() {
    const response = await api.messages.inbox();
    setConversations(response?.data ?? []);
    return data.conversations;
}

export async function hydrate() {
    const results = await Promise.allSettled([loadPosts(), loadUsers(), loadConversations()]);

    results.forEach((result, index) => {
        if (result.status === 'rejected') {
            console.warn(`[aura] failed to hydrate resource #${index}`, result.reason);
        }
    });
}
