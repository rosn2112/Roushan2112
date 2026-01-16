function showModal(title, body, imageUrl) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-body").innerText = body;
    document.getElementById("modal-image").src = imageUrl;
    document.getElementById("news-modal").style.display = "flex";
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

  // 🎨 Palette: Accessibility Enhancements
  document.addEventListener("DOMContentLoaded", function() {
    // 1. Make news feed items keyboard accessible
    const newsItems = document.querySelectorAll('.news-feed li');
    newsItems.forEach(function(item) {
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });

    // 2. Make close button keyboard accessible
    const closeBtn = document.querySelector('.close-button');
    if (closeBtn) {
      closeBtn.setAttribute('role', 'button');
      closeBtn.setAttribute('tabindex', '0');
      closeBtn.setAttribute('aria-label', 'Close modal');
      closeBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          closeModal();
        }
      });
    }

    // 3. Close modal on Escape key
    document.addEventListener('keydown', function(e) {
      const modal = document.getElementById("news-modal");
      if (e.key === 'Escape' && modal && modal.style.display === "flex") {
        closeModal();
      }
    });
  });
