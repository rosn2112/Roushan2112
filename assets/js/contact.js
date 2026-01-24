function showModal(title, body, imageUrl) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-body").innerText = body;
    document.getElementById("modal-image").src = imageUrl;
    document.getElementById("news-modal").style.display = "flex";
    // Ensure focus is moved to the modal for accessibility
    setTimeout(function() {
      var closeBtn = document.querySelector('.close-button');
      if (closeBtn) closeBtn.focus();
    }, 100);
  }

  function closeModal() {
    document.getElementById("news-modal").style.display = "none";
  }

  // Close modal if the user clicks outside the modal content
  window.onclick = function (event) {
    const modal = document.getElementById("news-modal");
    if (event.target === modal) {
      closeModal();
    }
  };

  document.addEventListener('DOMContentLoaded', function() {
    // Make news feed items keyboard accessible
    const newsItems = document.querySelectorAll('.news-feed li');

    for (var i = 0; i < newsItems.length; i++) {
      (function(item) {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');

        // Get title for aria-label from the strong tag
        const strongTag = item.querySelector('strong');
        const title = strongTag ? strongTag.textContent.trim() : 'News item';
        item.setAttribute('aria-label', 'View details for ' + title);

        item.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
          }
        });
      })(newsItems[i]);
    }

    // Make close button accessible
    const closeBtn = document.querySelector('.close-button');
    if (closeBtn) {
      closeBtn.setAttribute('tabindex', '0');
      closeBtn.setAttribute('role', 'button');
      closeBtn.setAttribute('aria-label', 'Close modal');
      closeBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          closeModal();
        }
      });
    }
  });
