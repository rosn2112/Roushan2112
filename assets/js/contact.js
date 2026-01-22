let lastFocusedElement;

function showModal(title, body, imageUrl) {
  lastFocusedElement = document.activeElement;
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerText = body;
  document.getElementById("modal-image").src = imageUrl;
  document.getElementById("news-modal").style.display = "flex";

  // Focus the close button for accessibility
  // Use a small timeout to ensure the modal is visible and focusable
  setTimeout(() => {
    const closeButton = document.querySelector('.close-button');
    if (closeButton) {
      closeButton.focus();
    }
  }, 50);

  // Add Escape key listener
  document.addEventListener('keydown', handleEscapeKey);
}

function closeModal() {
  document.getElementById("news-modal").style.display = "none";

  // Restore focus
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }

  // Remove Escape key listener
  document.removeEventListener('keydown', handleEscapeKey);
}

function handleEscapeKey(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
}

// Close modal if the user clicks outside the modal content
window.onclick = function (event) {
  const modal = document.getElementById("news-modal");
  if (event.target === modal) {
    closeModal();
  }
};

// Enhance News Feed Accessibility on Load
document.addEventListener('DOMContentLoaded', function() {
  const newsItems = document.querySelectorAll('.news-feed ul li');

  newsItems.forEach(item => {
    // Make focusable and interactive
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    // Add aria-label from title
    const titleElement = item.querySelector('strong');
    if (titleElement) {
      const titleText = titleElement.textContent.trim();
      item.setAttribute('aria-label', 'View details for ' + titleText);
    }

    // Add keyboard support
    item.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Since the click handler is defined inline in HTML,
        // triggering click() programmatically is the correct way.
        this.click();
      }
    });
  });

  // Make close button keyboard accessible if not already handled by click()
  const closeBtn = document.querySelector('.close-button');
  if (closeBtn) {
    closeBtn.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeModal();
      }
    });
  }
});
