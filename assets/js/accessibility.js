document.addEventListener('DOMContentLoaded', function() {
  // Map Enter and Space keys to click events for accessibility
  function makeClickable(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Prevent scrolling for Space
      event.target.click();
    }
  }

  // Select elements that are interactive but not natively buttons/links
  const selectors = [
    '.slider--prev',
    '.slider--next',
    '.news-feed li',
    '.close-button',
    '.header--nav-toggle'
  ];

  selectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
      // Ensure it has tabindex if not already set (fallback)
      if (!element.hasAttribute('tabindex')) {
        element.setAttribute('tabindex', '0');
      }
      // Ensure role="button" (fallback)
      if (!element.hasAttribute('role')) {
        element.setAttribute('role', 'button');
      }

      element.addEventListener('keydown', makeClickable);
    });
  });
});
