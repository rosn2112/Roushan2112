document.addEventListener('DOMContentLoaded', function() {

  // Helper to add keyboard accessibility to non-button interactive elements
  function makeAccessible(selector, label) {
    var elements = document.querySelectorAll(selector);
    Array.prototype.forEach.call(elements, function(el) {
      if (!el.getAttribute('role')) el.setAttribute('role', 'button');
      if (!el.getAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (label && !el.getAttribute('aria-label')) {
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

  // Slider buttons
  makeAccessible('.slider--prev', 'Previous slide');
  makeAccessible('.slider--next', 'Next slide');

  // Nav toggle
  makeAccessible('.header--nav-toggle', 'Toggle navigation');

  // Modal close button
  makeAccessible('.close-button', 'Close modal');

  // News feed items
  var newsItems = document.querySelectorAll('.news-feed ul li');
  Array.prototype.forEach.call(newsItems, function(el) {
     el.setAttribute('role', 'button');
     el.setAttribute('tabindex', '0');
     // Start description with the bold text if available
     var strong = el.querySelector('strong');
     var labelText = strong ? 'View update: ' + strong.innerText : 'View update';
     el.setAttribute('aria-label', labelText);

     el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
  });

});
