document.addEventListener('DOMContentLoaded', function() {
  // Add keyboard support for elements with role="button"
  var buttons = document.querySelectorAll('[role="button"]');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('keydown', function(e) {
      // Enter or Space
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); // Prevent scrolling for Space
        this.click();
      }
    });
  }
});
