function showModal(title, body, imageUrl) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-body").innerText = body;
    document.getElementById("modal-image").src = imageUrl;
    document.getElementById("news-modal").style.display = "flex";

    // Accessibility: Focus the close button when modal opens
    setTimeout(function() {
        const closeBtn = document.querySelector('.close-button');
        if (closeBtn) closeBtn.focus();
    }, 50);
}

function closeModal() {
    document.getElementById("news-modal").style.display = "none";
}

// Close modal if the user clicks outside the modal content
window.onclick = function (event) {
    const modal = document.getElementById("news-modal");
    if (event.target === modal) {
      closeModal();
    }
};

// Palette Accessibility Enhancements
(function() {
    // 1. Enable Keyboard Navigation for News Feed Items
    const newsItems = document.querySelectorAll('.news-feed ul li');
    newsItems.forEach(item => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // 2. Modal Accessibility: Close on Escape
    document.addEventListener('keydown', function(e) {
        const modal = document.getElementById("news-modal");
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });

    // 3. Modal Accessibility: Close Button Keyboard Support
    const closeBtn = document.querySelector('.close-button');
    if (closeBtn) {
        closeBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                closeModal();
            }
        });
    }
})();
