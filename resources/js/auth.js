import { api } from './core/api';
import { getToken, storeSession, clearSession } from './core/session';
import { bindThemeToggle, initTheme } from './ui/theme';
import { toast } from './ui/toast';
import { firstName } from './core/format';

initTheme();
bindThemeToggle(document);

const authMode = document.body.dataset.authMode || 'login';
const authUrls = {
    login: document.body.dataset.loginUrl || '/login',
    register: document.body.dataset.registerUrl || '/register',
    demo: document.body.dataset.demoUrl || '/demo',
    app: document.body.dataset.appUrl || '/app#/feed',
};
const routePath = (url) => new URL(url, window.location.origin).pathname;

// Signed-in users go to the app. The demo route intentionally starts a demo session.
if (authMode !== 'demo' && getToken()) {
    window.location.replace(authUrls.app);
}

const heading = document.querySelector('[data-auth-heading]');
const subheading = document.querySelector('[data-auth-subheading]');
const errorBox = document.querySelector('[data-auth-error]');
const errorText = document.querySelector('[data-auth-error-text]');

const headings = {
    login: {
        title: 'Senang melihatmu lagi.',
        subtitle: 'Masuk untuk melanjutkan percakapan dan cerita yang tertunda.',
    },
    register: {
        title: 'Mulai dengan tenang.',
        subtitle: 'Ciptakan ruangmu sendiri. Hanya butuh satu menit untuk bergabung.',
    },
};

function setTab(tab, { focusInput = true, updateLocation = false } = {}) {
    document.querySelectorAll('[data-auth-tab]').forEach((button) => {
        const active = button.dataset.authTab === tab;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-auth-form]').forEach((form) => {
        form.classList.toggle('hidden', form.dataset.authForm !== tab);
    });

    if (heading) heading.textContent = headings[tab].title;
    if (subheading) subheading.textContent = headings[tab].subtitle;
    hideError();

    if (updateLocation && (tab === 'login' || tab === 'register') && window.location.pathname !== routePath(authUrls[tab])) {
        window.history.pushState({ authTab: tab }, '', authUrls[tab]);
    }

    if (focusInput) {
        window.setTimeout(() => {
            document.querySelector(`[data-auth-form="${tab}"] input`)?.focus({ preventScroll: true });
        }, 120);
    }
}

document.querySelectorAll('[data-auth-tab]').forEach((button) => {
    button.addEventListener('click', () => setTab(button.dataset.authTab, { updateLocation: true }));
});

setTab(authMode === 'register' ? 'register' : 'login', { focusInput: false });

if (authMode === 'login' && new URLSearchParams(window.location.search).get('registered') === '1') {
    toast.success('Akun berhasil dibuat', 'Silakan masuk menggunakan email dan kata sandi barumu.');
    const currentQuery = new URLSearchParams(window.location.search);
    currentQuery.delete('registered');
    const cleanQuery = currentQuery.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}${window.location.hash}`);
}

window.addEventListener('popstate', () => {
    const tab = window.location.pathname === routePath(authUrls.register) ? 'register' : 'login';
    setTab(tab, { focusInput: false });
});

function hideError() {
    if (!errorBox) return;
    errorBox.classList.add('hidden');
    errorBox.classList.remove('flex');
    if (errorText) errorText.textContent = '';
}

function showError(message) {
    if (!errorBox) return;
    if (errorText) errorText.textContent = message;
    errorBox.classList.remove('hidden');
    errorBox.classList.add('flex');
    errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearFieldErrors(form) {
    form.querySelectorAll('[data-field-error]').forEach((element) => {
        element.classList.add('hidden');
        element.textContent = '';
    });
    form.querySelectorAll('.input-error').forEach((input) => input.classList.remove('input-error'));
}

function setFieldError(form, field, message) {
    const input = form.querySelector(`[name="${field}"]`);
    const label = form.querySelector(`[data-field-error="${field}"]`);

    input?.classList.add('input-error');
    if (label) {
        label.textContent = message;
        label.classList.remove('hidden');
    }
}

function setLoading(form, loading) {
    const button = form.querySelector('[data-submit]');
    const label = form.querySelector('[data-submit-label]');
    const spinner = form.querySelector('[data-submit-spinner]');

    if (!button) return;
    button.disabled = loading;
    button.classList.toggle('opacity-80', loading);
    label?.classList.toggle('opacity-80', loading);
    spinner?.classList.toggle('hidden', !loading);
    button.setAttribute('aria-busy', loading ? 'true' : 'false');
}

function handleApiError(form, error) {
    if (error.fields && Object.keys(error.fields).length) {
        Object.entries(error.fields).forEach(([field, message]) => setFieldError(form, field, message));
    }

    showError(error.message || 'Terjadi kesalahan. Coba lagi.');
    toast.error('Belum berhasil', error.message || 'Periksa kembali datamu.');
}

// Password visibility toggles ------------------------------------------------
document.querySelectorAll('[data-toggle-password]').forEach((button) => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.togglePassword);
        if (!input) return;

        const reveal = input.type === 'password';
        input.type = reveal ? 'text' : 'password';
        button.innerHTML = reveal
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-[18px] w-[18px]"><path d="M3 3l18 18"/><path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-2.2 2.9"/><path d="M6.3 7.9A16.4 16.4 0 0 0 2.5 12s3.5 6 9.5 6a9.7 9.7 0 0 0 3.6-.7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-[18px] w-[18px]"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>';
        button.setAttribute('aria-label', reveal ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
    });
});

// Password strength ---------------------------------------------------------
const registerPassword = document.getElementById('register-password');
const strengthFill = document.querySelector('[data-strength-fill]');
const strengthLabel = document.querySelector('[data-strength-label]');

registerPassword?.addEventListener('input', () => {
    const value = registerPassword.value;
    let score = 0;

    if (value.length >= 6) score += 1;
    if (value.length >= 10) score += 1;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
    if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1;

    const states = [
        { width: '0%', color: 'bg-coral', label: '—' },
        { width: '25%', color: 'bg-coral', label: 'Lemah' },
        { width: '50%', color: 'bg-gold', label: 'Cukup' },
        { width: '75%', color: 'bg-mint', label: 'Kuat' },
        { width: '100%', color: 'bg-iris', label: 'Hebat' },
    ];

    const state = states[value ? score : 0];
    if (strengthFill) {
        strengthFill.className = `strength-fill ${state.color}`;
        strengthFill.style.width = value ? state.width : '0%';
    }
    if (strengthLabel) {
        strengthLabel.textContent = value ? state.label : '—';
        strengthLabel.className = `w-10 shrink-0 text-right text-[10px] font-semibold uppercase tracking-wide ${score >= 3 ? 'text-mint-deep dark:text-mint' : 'text-muted'}`;
    }
});

// Demo entry ----------------------------------------------------------------
document.querySelector('[data-demo]')?.addEventListener('click', () => {
    window.location.assign(authUrls.demo);
});

// Forms ---------------------------------------------------------------------
const loginForm = document.querySelector('[data-auth-form="login"]');
const registerForm = document.querySelector('[data-auth-form="register"]');

loginForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(loginForm);
    hideError();

    const email = loginForm.elements.email.value.trim();
    const password = loginForm.elements.password.value;

    let invalid = false;
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        setFieldError(loginForm, 'email', 'Masukkan alamat email yang valid.');
        invalid = true;
    }
    if (!password) {
        setFieldError(loginForm, 'password', 'Kata sandi wajib diisi.');
        invalid = true;
    }
    if (invalid) return;

    setLoading(loginForm, true);

    try {
        const response = await api.auth.login({ email, password });
        if (!response?.token) throw new Error('Token masuk tidak ditemukan.');

        storeSession(response.token);
        const me = await api.auth.me();
        storeSession(null, me?.data ?? null);

        toast.success(`Selamat datang, ${firstName(me?.data?.name)}`, 'Menyiapkan ruangmu…');
        window.setTimeout(() => window.location.replace(authUrls.app), 650);
    } catch (error) {
        clearSession();
        handleApiError(loginForm, error);
    } finally {
        setLoading(loginForm, false);
    }
});

registerForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(registerForm);
    hideError();

    const name = registerForm.elements.name.value.trim();
    const email = registerForm.elements.email.value.trim();
    const password = registerForm.elements.password.value;
    const confirmation = registerForm.elements.password_confirmation.value;
    const terms = registerForm.elements.terms.checked;

    let invalid = false;
    if (name.length < 2) {
        setFieldError(registerForm, 'name', 'Nama minimal 2 karakter.');
        invalid = true;
    }
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        setFieldError(registerForm, 'email', 'Masukkan alamat email yang valid.');
        invalid = true;
    }
    if (password.length < 6) {
        setFieldError(registerForm, 'password', 'Kata sandi minimal 6 karakter.');
        invalid = true;
    }
    if (password !== confirmation) {
        setFieldError(registerForm, 'password_confirmation', 'Kata sandi belum sama.');
        invalid = true;
    }
    if (!terms) {
        showError('Kamu perlu menyetujui ketentuan dan kebijakan privasi untuk melanjutkan.');
        invalid = true;
    }
    if (invalid) return;

    setLoading(registerForm, true);

    try {
        await api.auth.register({ name, email, password });
        clearSession();

        const loginUrl = new URL(authUrls.login, window.location.origin);
        loginUrl.searchParams.set('registered', '1');
        window.location.replace(loginUrl.toString());
    } catch (error) {
        handleApiError(registerForm, error);
    } finally {
        setLoading(registerForm, false);
    }
});

if (authMode === 'demo' && loginForm) {
    void (async () => {
        if (getToken()) {
            try {
                await api.auth.logout();
            } catch {
                // Continue into the public demo even if the previous token has expired.
            }
        }

        clearSession();
        loginForm.elements.email.value = 'demo@aura.app';
        loginForm.elements.password.value = 'password';
        loginForm.requestSubmit();
    })();
}

document.querySelector('[data-forgot]')?.addEventListener('click', () => {
    toast.info('Reset kata sandi', 'Fitur pemulihan kata sandi sedang disiapkan. Untuk sekarang, hubungi admin Aura.');
});

// Focus the first input when the page is ready.
window.setTimeout(() => {
    if (authMode === 'demo') return;
    const tab = authMode === 'register' ? 'register' : 'login';
    document.querySelector(`[data-auth-tab="${tab}"].is-active`)
        && document.querySelector(`[data-auth-form="${tab}"] input`)?.focus({ preventScroll: true });
}, 350);
