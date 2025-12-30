// Accessibility enhancement script
// Handles keyboard navigation for elements that function as buttons but aren't <button> tags

document.addEventListener('DOMContentLoaded', function() {
  // Find all elements with role="button"
  const buttons = document.querySelectorAll('[role="button"]');

  buttons.forEach(function(button) {
    button.addEventListener('keydown', function(event) {
      // Check for Enter or Space keys
      if (event.key === 'Enter' || event.key === ' ') {
        // Prevent default scrolling for Space key
        if (event.key === ' ') {
          event.preventDefault();
        }

        // Trigger the click event
        this.click();
      }
    });
  });
});
