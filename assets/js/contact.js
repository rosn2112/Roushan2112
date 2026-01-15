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

  // Enable keyboard support for role="button" elements (news items, close button)
  document.addEventListener('keydown', function(event) {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.getAttribute('role') === 'button') {
      event.preventDefault(); // Prevent scrolling for space
      event.target.click();
    }
    // Close modal on Escape key
    if (event.key === 'Escape') {
      const modal = document.getElementById("news-modal");
      if (modal && modal.style.display === "flex") {
        closeModal();
      }
    }
  });
