import { emit } from './events';

let activeHandler = null;

export const ROUTES = {
    feed: '/feed',
    explore: '/explore',
    messages: '/messages',
    activity: '/activity',
    saved: '/saved',
    profile: '/profile',
};

export function parseRoute(hash = window.location.hash) {
    const raw = String(hash || '').replace(/^#/, '') || '/feed';
    const [pathPart, queryPart = ''] = raw.split('?');
    const segments = pathPart.split('/').filter(Boolean);
    const query = Object.fromEntries(new URLSearchParams(queryPart));

    let name = 'feed';
    const params = {};

    if (['explore', 'messages', 'activity', 'saved', 'profile'].includes(segments[0])) {
        name = segments[0];
    }

    if ((name === 'profile' || name === 'messages') && segments[1]) {
        params.id = segments[1];
    }

    return {
        name,
        params,
        query,
        path: pathPart || '/feed',
        hash: `#/${segments.join('/') || 'feed'}`,
    };
}

export function navigate(path = '/feed', { replace = false } = {}) {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    const target = `#${normalized}`;

    if (window.location.hash === target) {
        activeHandler?.();
        return;
    }

    if (replace) {
        window.history.replaceState(null, '', target);
        activeHandler?.();
    } else {
        window.location.hash = target;
    }
}

export function replaceQuery(path, query = {}) {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    const params = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            params.set(key, value);
        }
    });

    const suffix = params.toString() ? `?${params.toString()}` : '';
    window.history.replaceState(null, '', `#${normalized}${suffix}`);
}

export function startRouter(handler) {
    activeHandler = handler;

    const onHashChange = () => {
        const route = parseRoute();
        emit('route:changed', route);
        handler(route);
    };

    window.addEventListener('hashchange', onHashChange);
    onHashChange();

    return () => window.removeEventListener('hashchange', onHashChange);
}

export function activeRoute() {
    return parseRoute();
}

export function profilePath(userId) {
    return userId ? `/profile/${userId}` : '/profile';
}

export function conversationPath(userId) {
    return userId ? `/messages/${userId}` : '/messages';
}
