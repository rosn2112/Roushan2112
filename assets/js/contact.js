// Accessibility Enhancements & Modal Logic

// Inject focus styles for keyboard users
const style = document.createElement('style');
style.textContent = `
  .news-feed ul li:focus-visible,
  .close-button:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
`;
document.head.appendChild(style);

// Enhance news feed items for keyboard accessibility
document.addEventListener('DOMContentLoaded', () => {
  const newsItems = document.querySelectorAll('.news-feed ul li');
  newsItems.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });
});

let lastFocusedElement;

function showModal(title, body, imageUrl) {
  lastFocusedElement = document.activeElement;

  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerText = body;
  document.getElementById("modal-image").src = imageUrl;

  const modal = document.getElementById("news-modal");
  modal.style.display = "flex";

  // Focus management
  const closeBtn = modal.querySelector('.close-button');
  if (closeBtn) {
    closeBtn.focus();
  }

  // Trap focus and handle Escape
  document.addEventListener('keydown', handleModalKeydown);
}

function closeModal() {
  const modal = document.getElementById("news-modal");
  modal.style.display = "none";

  document.removeEventListener('keydown', handleModalKeydown);

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function handleModalKeydown(e) {
  const modal = document.getElementById("news-modal");

  if (e.key === 'Escape') {
    closeModal();
    return;
  }

  if (e.key === 'Tab') {
    // Basic focus trap
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) { // Shift + Tab
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else { // Tab
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }
}

// Close modal if the user clicks outside the modal content
window.onclick = function (event) {
  const modal = document.getElementById("news-modal");
  if (event.target === modal) {
    closeModal();
  }
};
