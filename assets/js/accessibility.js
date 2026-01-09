// Accessibility enhancements for keyboard navigation
// This script adds standard keyboard interaction (Enter/Space) to elements
// that have role="button" but are not native <button> elements.

document.addEventListener('DOMContentLoaded', function() {

  // Helper to trigger click on Enter or Space
  function handleKeyboardActivation(event) {
    // Check if the key is Enter or Space
    if (event.key === 'Enter' || event.key === ' ') {
      // Prevent default behavior for Space (scrolling)
      if (event.key === ' ') {
        event.preventDefault();
      }

      // Trigger the click event
      event.target.click();
    }
  }

  // Add event listener to all current and future elements with role="button"
  // We use event delegation on the document body
  document.body.addEventListener('keydown', function(event) {
    // Check if the target has role="button" and is NOT a native button or link (which handle this natively)
    // Note: <a> tags handle Enter natively, but not Space.

    const target = event.target;

    if (target && target.getAttribute('role') === 'button') {
      const tagName = target.tagName.toLowerCase();

      // Native buttons handle both.
      if (tagName === 'button') return;

      // Native links handle Enter, but we might want Space support if it acts like a button.
      // However, preventing default scroll on Space for links is good practice if they are buttons.
      if (tagName === 'a' && event.key === 'Enter') return;

      handleKeyboardActivation(event);
    }
  });

  // Modal accessibility
  const modal = document.getElementById("news-modal");

  // Close modal on Escape key
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal && modal.style.display === 'flex') {
      // Call the global close function if it exists
      if (typeof closeModal === 'function') {
        closeModal();
      } else {
         modal.style.display = "none";
      }
    }
  });

});
