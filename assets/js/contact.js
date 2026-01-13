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

  // Keyboard accessibility
  document.addEventListener('keydown', function(event) {
    // Close modal on Escape
    if (event.key === 'Escape') {
      closeModal();
    }

    // Trigger click on Enter or Space for non-native buttons with role="button"
    if (event.key === 'Enter' || event.key === ' ') {
      const target = event.target;
      const role = target.getAttribute('role');
      const tagName = target.tagName;

      // Only handle if it's not a native interactive element
      if (role === 'button' &&
          !['BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'A'].includes(tagName)) {

        // Prevent default scrolling for Space
        if (event.key === ' ') {
          event.preventDefault();
        }

        target.click();
      }
    }
  });
