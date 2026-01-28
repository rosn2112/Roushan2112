// Variable to store the element that triggered the modal
var lastFocusedElement;

function showModal(title, body, imageUrl) {
  lastFocusedElement = document.activeElement;
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerText = body;
  document.getElementById("modal-image").src = imageUrl;

  var modal = document.getElementById("news-modal");
  modal.style.display = "flex";
  // Add accessibility attributes when opening
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('role', 'dialog');

  // Move focus to the close button
  setTimeout(function() {
    var closeBtn = modal.querySelector('.close-button');
    if (closeBtn) {
      closeBtn.focus();
    }
  }, 100);
}

function closeModal() {
  document.getElementById("news-modal").style.display = "none";
  // Restore focus to the element that opened the modal
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

// Close modal if the user clicks outside the modal content
window.addEventListener('click', function(event) {
  var modal = document.getElementById("news-modal");
  if (event.target === modal) {
    closeModal();
  }
});

// Close modal on Escape key press
document.addEventListener('keydown', function(event) {
  var modal = document.getElementById("news-modal");
  if (event.key === 'Escape' && modal.style.display === 'flex') {
    closeModal();
  }
});

// Initialize accessibility features for news feed items
(function() {
  var newsItems = document.querySelectorAll('.news-feed ul li');
  for (var i = 0; i < newsItems.length; i++) {
    var item = newsItems[i];
    // Make items focusable and announce as buttons
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    // Add keyboard interaction (Enter/Space to trigger click)
    item.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  }
})();
