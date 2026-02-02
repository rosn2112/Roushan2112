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

document.addEventListener("DOMContentLoaded", function() {
  // Make news feed items keyboard accessible
  const newsItems = document.querySelectorAll(".news-feed li");
  newsItems.forEach(item => {
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.click();
      }
    });
  });

  // Add accessible labels to social links
  const socialLinks = document.querySelectorAll(".contact-card a");
  socialLinks.forEach(link => {
    const icon = link.querySelector("i");
    if (icon) {
      if (icon.classList.contains("fa-envelope")) {
        link.setAttribute("aria-label", "Email Me");
      } else if (icon.classList.contains("fa-linkedin")) {
        link.setAttribute("aria-label", "LinkedIn Profile");
      } else if (icon.classList.contains("fa-instagram")) {
        link.setAttribute("aria-label", "Instagram Profile");
      }
    }
  });
});
