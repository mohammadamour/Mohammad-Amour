document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initMobileMenu();
    initHeaderScroll();
    initWorkAccordion();
});

function resolveTranslation(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function getInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'ar' || paramLang === 'en') {
        return paramLang;
    }

    try {
        const stored = localStorage.getItem('site_lang');
        if (stored === 'ar' || stored === 'en') {
            return stored;
        }
    } catch (_) {
        // Ignore storage restrictions
    }

    return navigator.language && navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

function applyLanguage(lang, { syncUrl = false } = {}) {
    const dict = window.TRANSLATIONS?.[lang];
    if (!dict) return;

    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    if (dict._title) {
        document.title = dict._title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict._description) {
        metaDesc.setAttribute('content', dict._description);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        const value = resolveTranslation(dict, key);
        if (typeof value === 'string') {
            el.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.getAttribute('data-i18n-alt');
        const value = resolveTranslation(dict, key);
        if (typeof value === 'string') {
            el.setAttribute('alt', value);
        }
    });

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn && dict.langToggle) {
        toggleBtn.textContent = dict.langToggle.label;
        toggleBtn.setAttribute('aria-label', dict.langToggle.aria);
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks && dict.nav) {
        const isOpen = navLinks.classList.contains('active');
        menuToggle.setAttribute('aria-label', isOpen ? dict.nav.menuClose : dict.nav.menuOpen);
    }

    try {
        localStorage.setItem('site_lang', lang);
    } catch (_) {
        // Ignore storage restrictions
    }

    if (syncUrl) {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState({}, '', url);
    }
}

function initLanguage() {
    const initial = getInitialLanguage();
    applyLanguage(initial);

    const toggleBtn = document.getElementById('lang-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const nextLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
        applyLanguage(nextLang, { syncUrl: true });
    });
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const iconMenu = toggle?.querySelector('.icon-menu');
    const iconClose = toggle?.querySelector('.icon-close');

    if (!toggle || !navLinks) return;

    const setMenuOpen = (open) => {
        navLinks.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));

        const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
        const navDict = window.TRANSLATIONS?.[lang]?.nav;
        const label = open ? (navDict?.menuClose || 'Close menu') : (navDict?.menuOpen || 'Open menu');
        toggle.setAttribute('aria-label', label);

        iconMenu?.classList.toggle('hidden', open);
        iconClose?.classList.toggle('hidden', !open);
    };

    toggle.addEventListener('click', () => {
        setMenuOpen(!navLinks.classList.contains('active'));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 15);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

function initWorkAccordion() {
    const items = document.querySelectorAll('.work-item');
    if (!items.length) return;

    items.forEach((item) => {
        const trigger = item.querySelector('.work-item__trigger');
        const symbol = item.querySelector('.work-item__symbol');

        if (!trigger) return;

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('is-open');

            items.forEach((other) => {
                other.classList.remove('is-open');
                const otherTrigger = other.querySelector('.work-item__trigger');
                const otherSymbol = other.querySelector('.work-item__symbol');
                if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                if (otherSymbol) otherSymbol.textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
                if (symbol) symbol.textContent = '−';
            }
        });
    });
}
