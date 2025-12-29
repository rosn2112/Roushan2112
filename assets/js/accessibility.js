document.addEventListener('DOMContentLoaded', function() {
  // Add keyboard support for elements acting as buttons
  var clickableElements = document.querySelectorAll('[role="button"], .header--nav-toggle, .slider--prev, .slider--next, .outer-nav--return');

  clickableElements.forEach(function(element) {
    if (!element.getAttribute('tabindex')) {
      element.setAttribute('tabindex', '0');
    }
    if (!element.getAttribute('role')) {
      element.setAttribute('role', 'button');
    }

    element.addEventListener('keydown', function(event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        element.click();
      }
    });
  });

  // Add aria-expanded toggling for nav
  var navToggle = document.querySelector('.header--nav-toggle');
  if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Toggle navigation');
      navToggle.addEventListener('click', function() {
          var isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
          navToggle.setAttribute('aria-expanded', !isExpanded);
      });
  }

  // Close nav accessible handling
  var navReturn = document.querySelector('.outer-nav--return');
  if (navReturn) {
      navReturn.setAttribute('aria-label', 'Close navigation');
      navReturn.addEventListener('click', function() {
          if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      });
  }
});
