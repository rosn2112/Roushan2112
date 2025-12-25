document.addEventListener('DOMContentLoaded', function() {
  // Add keyboard support for elements with role="button"
  const buttons = document.querySelectorAll('[role="button"]');

  buttons.forEach(function(button) {
    button.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });
});
