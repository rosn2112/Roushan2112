document.addEventListener('DOMContentLoaded', function() {
    // Helper to add keyboard accessibility to non-button interactive elements
    function makeInteractive(element, label) {
        if (!element) return;

        element.setAttribute('role', 'button');
        element.setAttribute('tabindex', '0');
        if (label) {
            element.setAttribute('aria-label', label);
        }

        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                element.click();
            }
        });
    }

    // Slider controls
    const sliderPrev = document.querySelector('.slider--prev');
    const sliderNext = document.querySelector('.slider--next');
    makeInteractive(sliderPrev, 'Previous Slide');
    makeInteractive(sliderNext, 'Next Slide');

    // Navigation toggle
    const navToggle = document.querySelector('.header--nav-toggle');
    if (navToggle) {
        makeInteractive(navToggle, 'Toggle Navigation');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-controls', 'outer-nav');

        // Observer to watch for class changes on perspective to update aria-expanded
        // The original code adds 'perspective--modalview' to .perspective when open
        const perspective = document.querySelector('.perspective');
        if (perspective) {
            const observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.attributeName === 'class') {
                        const isOpen = perspective.classList.contains('perspective--modalview');
                        navToggle.setAttribute('aria-expanded', isOpen);
                    }
                });
            });
            observer.observe(perspective, { attributes: true });
        }
    }

    // Header CTA
    const headerCta = document.querySelector('.header--cta');
    if (headerCta) {
        headerCta.setAttribute('aria-label', 'Hire Me');
    }

    // Social Links
    // Finding links that contain specific icons
    const socialMap = [
        { selector: '.fa-envelope', label: 'Send Email' },
        { selector: '.fa-linkedin', label: 'Visit LinkedIn Profile' },
        { selector: '.fa-instagram', label: 'Visit Instagram Profile' }
    ];

    socialMap.forEach(item => {
        const icon = document.querySelector(item.selector);
        if (icon) {
            const link = icon.closest('a');
            if (link) {
                link.setAttribute('aria-label', item.label);
            }
        }
    });

    // News Feed Items
    const newsItems = document.querySelectorAll('.news-feed ul li');
    newsItems.forEach((item, index) => {
        const titleElement = item.querySelector('strong');
        const title = titleElement ? titleElement.innerText : `News Update ${index + 1}`;
        makeInteractive(item, `View details for ${title}`);
    });
});
