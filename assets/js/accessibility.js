document.addEventListener('DOMContentLoaded', function() {
  // Add keyboard support for elements with role="button"
  document.body.addEventListener('keydown', function(event) {
    // Check if the event target has role="button"
    if (event.target.getAttribute('role') === 'button') {
      // Check for Enter or Space key
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); // Prevent scrolling for Space
        event.target.click(); // Trigger the click event
      }
    }
  });
});
