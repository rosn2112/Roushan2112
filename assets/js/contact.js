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

  // Add keyboard accessibility for elements with onclick handlers
document.addEventListener('keydown', function(event) {
  // Check if the event target is an element that should be interactive
  // We look for elements with tabindex="0" and an onclick attribute or specific classes
  if (event.key === 'Enter' || event.key === ' ') {
    const target = event.target;
    // Check if the element is focusable and is a custom interactive element
    // Note: Native buttons and links handle Enter automatically, so we skip them unless we want to force it
    // But links don't handle Space, so Space support is good for them too if we treat them as buttons
    // Here we specifically target our modified elements
    if (target.getAttribute('tabindex') === '0' && (target.hasAttribute('onclick') || target.classList.contains('close-button'))) {
      event.preventDefault(); // Prevent scrolling for Space
      target.click();
    }
  }
});
