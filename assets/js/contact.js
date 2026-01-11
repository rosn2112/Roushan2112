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

  // Keyboard Accessibility
  document.addEventListener('keydown', function(event) {
    // Close modal on Escape
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  // Add keyboard support to interactive elements that are not native buttons/links
  document.querySelectorAll('[role="button"]').forEach(function(el) {
    el.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            // Trigger the click handler
            el.click();
        }
    });
  });
