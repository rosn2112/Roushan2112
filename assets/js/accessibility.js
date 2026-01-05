/**
 * Palette's Accessibility Enhancements
 * Adds keyboard support (Enter/Space) to non-semantic interactive elements.
 */
document.addEventListener('DOMContentLoaded', function() {
  // Elements that act as buttons but aren't <button> or <a>
  const interactiveSelectors = [
    '.news-feed li',
    '.header--nav-toggle',
    '.slider--prev',
    '.slider--next',
    '.close-button'
  ];

  const elements = document.querySelectorAll(interactiveSelectors.join(', '));

  Array.prototype.forEach.call(elements, function(el) {
    el.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Trigger the click event which handles the logic (jQuery or inline onclick)
        el.click();
      }
    });
  });
});
