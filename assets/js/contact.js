var lastFocusedElement;

function showModal(title, body, imageUrl) {
  lastFocusedElement = document.activeElement;
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-body").innerText = body;
  document.getElementById("modal-image").src = imageUrl;
  var modal = document.getElementById("news-modal");
  modal.style.display = "flex";

  // Set focus to the close button or the modal content
  var closeButton = modal.querySelector('.close-button');
  if (closeButton) {
    closeButton.focus();
  } else {
    modal.focus();
  }

  // Add escape listener
  document.addEventListener('keydown', handleModalKeydown);
}

function closeModal() {
  document.getElementById("news-modal").style.display = "none";
  document.removeEventListener('keydown', handleModalKeydown);
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function handleModalKeydown(e) {
  var modal = document.getElementById("news-modal");
  if (modal.style.display === 'none') return;

  if (e.key === 'Escape') {
    closeModal();
  }

  if (e.key === 'Tab') {
    // Trap focus
    var focusableElements = modal.querySelectorAll('a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select, [tabindex]:not([tabindex="-1"])');
    var firstElement = focusableElements[0];
    var lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }
}

// Close modal if the user clicks outside the modal content
window.onclick = function (event) {
  const modal = document.getElementById("news-modal");
  if (event.target === modal) {
    closeModal();
  }
};
