document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initHeaderScroll();
    initWorkAccordion();
});

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const iconMenu = toggle?.querySelector('.icon-menu');
    const iconClose = toggle?.querySelector('.icon-close');

    if (!toggle || !navLinks) return;

    const setMenuOpen = (open) => {
        navLinks.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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

            // Close all items
            items.forEach((other) => {
                other.classList.remove('is-open');
                const otherTrigger = other.querySelector('.work-item__trigger');
                const otherSymbol = other.querySelector('.work-item__symbol');
                if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                if (otherSymbol) otherSymbol.textContent = '+';
            });

            // If it wasn't open, open it
            if (!isOpen) {
                item.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
                if (symbol) symbol.textContent = '−';
            }
        });
    });
}
