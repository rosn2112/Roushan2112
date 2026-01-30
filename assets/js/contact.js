var lastFocusedElement;

function showModal(title, body, imageUrl) {
  lastFocusedElement = document.activeElement;
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerText = body;
  document.getElementById("modal-image").src = imageUrl;

  var modal = document.getElementById("news-modal");
  modal.style.display = "flex";
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('role', 'dialog');

  // Focus the close button after a short delay to ensure visibility
  var closeButton = document.querySelector('.close-button');
  if (closeButton) {
    setTimeout(function() { closeButton.focus(); }, 100);
  }
}

function closeModal() {
  document.getElementById("news-modal").style.display = "none";
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

// Initialize accessibility enhancements
document.addEventListener('DOMContentLoaded', function() {
  // Make news feed items keyboard accessible
  var newsItems = document.querySelectorAll('.news-feed li');
  for (var i = 0; i < newsItems.length; i++) {
    var item = newsItems[i];
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  }

  // Make close button keyboard accessible
  var closeButton = document.querySelector('.close-button');
  if (closeButton) {
    closeButton.setAttribute('tabindex', '0');
    closeButton.setAttribute('role', 'button');
    closeButton.setAttribute('aria-label', 'Close modal');
    closeButton.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeModal();
      }
    });
  }

  // Close modal on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      var modal = document.getElementById("news-modal");
      if (modal && modal.style.display === "flex") {
        closeModal();
      }
    }
  });
});

// Close modal if the user clicks outside the modal content
window.onclick = function (event) {
  const modal = document.getElementById("news-modal");
  if (event.target === modal) {
    closeModal();
  }
};
