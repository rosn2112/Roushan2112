document.addEventListener('DOMContentLoaded', function() {
  // Helper to make elements keyboard accessible
  function makeAccessible(selector, label) {
    var elements = document.querySelectorAll(selector);
    Array.prototype.forEach.call(elements, function(el) {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      if (label) {
        el.setAttribute('aria-label', label);
      }

      el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    });
  }

  // Interactive elements that need keyboard support
  makeAccessible('.header--nav-toggle', 'Toggle navigation');
  makeAccessible('.slider--prev', 'Previous slide');
  makeAccessible('.slider--next', 'Next slide');
  makeAccessible('.close-button', 'Close modal');

  // News feed items use their content as label
  makeAccessible('.news-feed li');
});
