document.addEventListener('DOMContentLoaded', function() {
    // Helper to add keyboard support to clickable elements
    function addKeyboardSupport(selector) {
        var elements = document.querySelectorAll(selector);
        for (var i = 0; i < elements.length; i++) {
            var el = elements[i];
            el.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        }
    }

    // Add support to News Feed Items
    addKeyboardSupport('.news-feed ul li');

    // Add support to Nav Toggle
    addKeyboardSupport('.header--nav-toggle');

    // Add support to Slider Controls
    addKeyboardSupport('.slider--prev, .slider--next');

    // Add support to Modal Close Button
    addKeyboardSupport('.close-button');

    // Add Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            var modal = document.getElementById("news-modal");
            // Check if modal exists and is visible (display: flex as per contact.js)
            if (modal && modal.style.display === "flex") {
                if (typeof closeModal === 'function') {
                    closeModal();
                }
            }
        }
    });
});
