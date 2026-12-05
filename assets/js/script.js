// ===============================
// Mobile navigation
// ===============================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}

// ===============================
// Slideshow
// ===============================
const slides = Array.from(document.querySelectorAll(".slideshow .slide"));
const dots = Array.from(document.querySelectorAll(".home-hero .dot"));

if (slides.length > 0) {
  let slideIndex = slides.findIndex((slide) => slide.classList.contains("active"));
  slideIndex = slideIndex < 0 ? 0 : slideIndex;

  const showSlide = (index) => {
    slideIndex = index;
    slides.forEach((slide, slideNumber) => {
      slide.classList.toggle("active", slideNumber === slideIndex);
    });
    dots.forEach((dot, dotNumber) => {
      dot.classList.toggle("active", dotNumber === slideIndex);
    });
  };

  showSlide(slideIndex);

  let slideshowTimer = setInterval(() => {
    showSlide((slideIndex + 1) % slides.length);
  }, 5000);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      clearInterval(slideshowTimer);
      slideshowTimer = setInterval(() => {
        showSlide((slideIndex + 1) % slides.length);
      }, 5000);
    });
  });
}

// ===============================
// FAQ Toggle
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const faqs = document.querySelectorAll(".faq-item");

  faqs.forEach((faq) => {
    faq.addEventListener("click", () => {
      faq.classList.toggle("active");

      // Toggle answer visibility
      let answer = faq.querySelector(".faq-answer");
      if (faq.classList.contains("active")) {
        answer.style.maxHeight = answer.scrollHeight + "px";
      } else {
        answer.style.maxHeight = null;
      }
    });
  });
});
// Toggle service details
document.querySelectorAll('.learn-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-target');
    const targetDetails = document.getElementById(targetId);

    // Close all others
    document.querySelectorAll('.service-details').forEach(detail => {
      if (detail !== targetDetails) {
        detail.classList.remove('active');
      }
    });

    // Toggle selected
    targetDetails.classList.toggle('active');
  });
});

// Close buttons
document.querySelectorAll('.close-details').forEach(closeBtn => {
  closeBtn.addEventListener('click', (e) => {
    e.target.closest('.service-details').classList.remove('active');
  });
});

