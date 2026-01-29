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

  // Palette: Add keyboard support for interactive elements
  document.addEventListener('DOMContentLoaded', function() {
    const newsItems = document.querySelectorAll('.news-feed li');
    newsItems.forEach(item => {
      item.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.click();
        }
      });
    });

    const navToggle = document.querySelector('.header--nav-toggle');
    if (navToggle) {
      navToggle.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.click();
        }
      });
    }
  });
