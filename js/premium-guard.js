import { initAuthListener } from './global-auth.js';

// Protege las páginas Premium también cuando se abren mediante una URL directa.
const rootUrl = new URL('../', import.meta.url);
const loginUrl = new URL('login.html', rootUrl);
const catalogUrl = new URL('mini-retos/index.html?acceso=premium', rootUrl);
let finished = false;

const timeout = window.setTimeout(() => {
    if (!finished) window.location.replace(catalogUrl.href);
}, 10000);

initAuthListener((user, data) => {
    if (finished) return;
    if (!user) {
        finished = true;
        window.clearTimeout(timeout);
        window.location.replace(loginUrl.href);
        return;
    }

    const expiresAt = data?.premiumHasta ? new Date(data.premiumHasta) : null;
    const premiumActive = data?.plan === 'premium'
        && data?.premiumActivo === true
        && (!expiresAt || expiresAt >= new Date());

    if (!premiumActive) {
        finished = true;
        window.clearTimeout(timeout);
        window.location.replace(catalogUrl.href);
        return;
    }

    finished = true;
    window.clearTimeout(timeout);
    document.documentElement.classList.remove('premium-checking');
});
