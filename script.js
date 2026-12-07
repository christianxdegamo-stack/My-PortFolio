
document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".photo-card");
  const photos = document.querySelectorAll(".photo-card img");

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");

  const closeBtn = document.getElementById("closeLightbox");
  const prevBtn = document.getElementById("prevPhoto");
  const nextBtn = document.getElementById("nextPhoto");
  const counter = document.getElementById("imageCounter");

  let currentIndex = 0;

  // Smooth gallery animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  cards.forEach(card => observer.observe(card));

  // Update image viewer
  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;

    lightboxImage.src = photos[currentIndex].src;
    lightboxImage.alt = photos[currentIndex].alt;

    counter.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
  }

  // Open viewer
  photos.forEach((photo, index) => {
    photo.addEventListener("click", () => {
      showPhoto(index);
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  // Close viewer
  function closeViewer() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeViewer);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeViewer();
    }
  });

  // Previous photo
  prevBtn.addEventListener("click", event => {
    event.stopPropagation();
    showPhoto(currentIndex - 1);
  });

  // Next photo
  nextBtn.addEventListener("click", event => {
    event.stopPropagation();
    showPhoto(currentIndex + 1);
  });

  // Keyboard controls
  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeViewer();
    }

    if (event.key === "ArrowRight") {
      showPhoto(currentIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      showPhoto(currentIndex - 1);
    }
  });

});
