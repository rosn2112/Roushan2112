// Accessibility enhancements
// Handles keyboard navigation (Enter/Space) for elements with role="button"

document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('[role="button"]');

  buttons.forEach(function(button) {
    button.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Use native click to ensure compatibility with jQuery event handlers
        this.click();
      }
    });
  });
});
