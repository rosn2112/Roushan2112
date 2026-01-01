// Accessibility enhancements for keyboard navigation
document.addEventListener('DOMContentLoaded', function() {
  // Select all elements with role="button"
  var buttons = document.querySelectorAll('[role="button"]');

  // Convert NodeList to Array for compatibility with older browsers if needed,
  // but for modern usage, forEach is fine.
  Array.prototype.forEach.call(buttons, function(button) {
    button.addEventListener('keydown', function(event) {
      // Check for Enter or Space key
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); // Prevent default scrolling for Space
        button.click(); // Trigger the click event
      }
    });
  });
});
