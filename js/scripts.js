/*
 * Moustapha Daouda Dala: page scripts.
 * Almanac keeps still: nothing animates on scroll. This marks the section in
 * view in the sticky folio bar and powers the "Copy address" buttons.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Mark the folio link for the section currently in view
    const links = Array.from(document.querySelectorAll('.folio__nav a[href^="#"]'));
    const targets = links
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window && targets.length) {
        const setCurrent = (id) => {
            links.forEach((link) => {
                if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setCurrent(entry.target.id);
            });
        }, { rootMargin: '-30% 0px -60% 0px' });
        targets.forEach((target) => observer.observe(target));
    }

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
