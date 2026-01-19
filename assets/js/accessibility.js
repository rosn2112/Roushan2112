
/**
 * Palette: Accessibility Enhancements
 * Improves keyboard navigation and screen reader support for News Feed and Modal.
 */

(function() {
  // 1. Enhance News Feed Items
  const newsItems = document.querySelectorAll('.news-feed ul li');
  newsItems.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    // Add aria-label based on the bold text inside
    const title = item.querySelector('strong')?.innerText || 'News update';
    item.setAttribute('aria-label', `Read update: ${title}`);

    // Keyboard trigger
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  // 2. Enhance Modal Close Button
  const closeBtn = document.querySelector('.close-button');
  if (closeBtn) {
    closeBtn.setAttribute('role', 'button');
    closeBtn.setAttribute('tabindex', '0');
    closeBtn.setAttribute('aria-label', 'Close modal');

    closeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeBtn.click();
      }
    });
  }

  // 3. Focus Management & Global Shortcuts
  let lastFocusedElement = null;

  // Proxy showModal to trap focus
  if (typeof window.showModal === 'function') {
    const originalShowModal = window.showModal;
    window.showModal = function(...args) {
      lastFocusedElement = document.activeElement;
      originalShowModal.apply(this, args);

      // Move focus to close button
      setTimeout(() => {
        if (closeBtn) closeBtn.focus();
      }, 50); // Small delay to allow display change
    };
  }

  // Proxy closeModal to restore focus
  if (typeof window.closeModal === 'function') {
    const originalCloseModal = window.closeModal;
    window.closeModal = function(...args) {
      originalCloseModal.apply(this, args);
      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    };
  }

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById("news-modal");
    if (e.key === 'Escape' && modal && modal.style.display === "flex") {
      if (typeof window.closeModal === 'function') {
        window.closeModal();
      }
    }
  });

  // 4. Inject Focus Styles (Visual Feedback)
  const style = document.createElement('style');
  style.textContent = `
    .news-feed ul li:focus {
      outline: 2px solid #0f33ff;
      background: rgba(255, 255, 255, 0.2);
    }
    .close-button:focus {
      outline: 2px solid white;
      text-shadow: 0 0 10px white;
    }
  `;
  document.head.appendChild(style);

})();
