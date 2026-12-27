document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.menu');
    const header = document.querySelector('.folio');
    const links = Array.from(header.querySelectorAll('nav a'));
    const targets = links.map(link => document.querySelector(link.hash));
    const closeMenu = () => menu.setAttribute('aria-expanded', 'false');

    menu.hidden = false;
    menu.addEventListener('click', () => {
        menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', event => {
        if (!menu.contains(event.target)) closeMenu();
    });
    header.addEventListener('focusout', event => {
        if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
            closeMenu();
            menu.focus();
        }
    });

    // Keep the last section active even when it is shorter than the viewport.
    function markSection() {
        const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        const current = bottom ? targets.at(-1) : targets.findLast(section =>
            section.getBoundingClientRect().top <= header.offsetHeight + 40);
        links.forEach((link, index) => {
            if (targets[index] === current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', markSection, { passive: true });
    window.addEventListener('resize', markSection);
    markSection();

    // Copy the email address, for visitors without a desktop mail client
    if (navigator.clipboard && window.isSecureContext) {
        document.querySelectorAll('button.copy[data-copy]').forEach((button) => {
            const status = button.nextElementSibling;
            let timer;
            button.hidden = false;
            button.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(button.dataset.copy);
                    if (status) status.textContent = 'Copied';
                } catch (error) {
                    if (status) status.textContent = 'Could not copy. Select the address and copy it.';
                }
                clearTimeout(timer);
                timer = setTimeout(() => { if (status) status.textContent = ''; }, 4000);
            });
        });
    }
});
