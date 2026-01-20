/**
 * Palette: Accessibility Enhancements
 * Adds keyboard support (Enter/Space) to elements with role="button"
 */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var buttons = document.querySelectorAll('[role="button"]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('keydown', function(e) {
        // Support Enter and Space keys
        if (e.key === 'Enter' || e.key === ' ' || e.keyCode === 13 || e.keyCode === 32) {
          e.preventDefault(); // Prevent scrolling for space
          this.click();
        }
      });
    }
  });
})();
