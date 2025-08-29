// AOS Init
AOS.init();

// Hamburger Menu
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Back to Top
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Dark Mode
const darkModeToggle = document.getElementById("dark-mode-toggle");
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Pricing Toggle
const priceToggle = document.getElementById("price-toggle");
const prices = document.querySelectorAll(".price");
priceToggle.addEventListener("change", () => {
  prices.forEach(price => {
    price.textContent = priceToggle.checked
      ? price.dataset.yearly
      : price.dataset.monthly;
  });
});

// Testimonials Carousel
let currentSlide = 0;
const slides = document.querySelectorAll(".testimonial-slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
  currentSlide = index;
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
  });
});

// Auto Slide
setInterval(() => {
  let nextSlide = (currentSlide + 1) % slides.length;
  showSlide(nextSlide);
}, 5000);

showSlide(0);

// Newsletter Validation
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMsg = document.getElementById("newsletter-msg");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterEmail.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    newsletterMsg.textContent = "Please enter a valid email address.";
    newsletterMsg.style.color = "red";
  } else {
    newsletterMsg.textContent = "✅ Thank you for subscribing!";
    newsletterMsg.style.color = "green";
    newsletterForm.reset();
  }
});

// Contact Form Validation
const contactForm = document.getElementById("contact-form");
const contactMsg = document.getElementById("contact-msg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    contactMsg.textContent = "⚠ Please fill in all fields.";
    contactMsg.style.color = "red";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    contactMsg.textContent = "⚠ Enter a valid email.";
    contactMsg.style.color = "red";
    return;
  }

  contactMsg.textContent = "✅ Message sent successfully!";
  contactMsg.style.color = "green";
  contactForm.reset();
});
