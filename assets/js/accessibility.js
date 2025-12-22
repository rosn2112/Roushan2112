document.addEventListener('DOMContentLoaded', function() {
  // Select all elements with role="button"
  var buttons = document.querySelectorAll('[role="button"]');

  Array.prototype.forEach.call(buttons, function(btn) {
    btn.addEventListener('keydown', function(e) {
      // Check for Enter or Space
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); // Prevent default scrolling for Space
        this.click(); // Trigger the click event
      }
    });
  });
});
