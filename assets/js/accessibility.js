// Accessibility helper for keyboard navigation
// Adds Enter/Space support for elements with role="button"

document.addEventListener('keydown', function(event) {
  // Check if the target is an element with role="button"
  if (event.target.getAttribute('role') === 'button') {
    // Check for Enter (13) or Space (32) keys
    if (event.keyCode === 13 || event.keyCode === 32) {
      event.preventDefault(); // Prevent default behavior (like scrolling for space)
      event.target.click();   // Trigger the click event
    }
  }
});
