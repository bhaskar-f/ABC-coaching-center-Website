// ============================
// Hero Slider
// ============================
const slides = document.querySelectorAll("#hero_slider .slide");
const dots = document.querySelectorAll("#hero_slider .dot");
const leftArrow = document.querySelector("#hero_slider .arrow.left");
const rightArrow = document.querySelector("#hero_slider .arrow.right");

let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

if (rightArrow && leftArrow) {
  rightArrow.addEventListener("click", nextSlide);
  leftArrow.addEventListener("click", prevSlide);
}

if (dots.length > 0) {
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });
}

setInterval(nextSlide, 5000);

// ============================
// Courses Slider
// ============================
const courseCards = document.querySelectorAll(".course_card");
const courseLeftArrow = document.querySelector(".course_arrow.left");
const courseRightArrow = document.querySelector(".course_arrow.right");
let currentCourseIndex = 0;

function showCourse(index) {
  courseCards.forEach((card, i) => {
    card.style.display = i === index ? "block" : "none";
  });
}

if (courseCards.length > 0) {
  showCourse(currentCourseIndex);
}

if (courseRightArrow && courseLeftArrow) {
  courseRightArrow.addEventListener("click", () => {
    currentCourseIndex = (currentCourseIndex + 1) % courseCards.length;
    showCourse(currentCourseIndex);
  });

  courseLeftArrow.addEventListener("click", () => {
    currentCourseIndex = (currentCourseIndex - 1 + courseCards.length) % courseCards.length;
    showCourse(currentCourseIndex);
  });
}

// ============================
// Testimonials Auto Cycle
// ============================
const testimonials = document.querySelectorAll(".testimonial");
let testimonialIndex = 0;

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.toggle("active", i === index);
  });
}

if (testimonials.length > 0) {
  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
  }, 7000);
}

// ============================
// Gallery Lightbox
// ============================
const galleryImages = document.querySelectorAll(".gallery-img");

if (galleryImages.length > 0) {
  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      const src = img.getAttribute("src");
      const lightbox = document.createElement("div");
      lightbox.classList.add("lightbox");
      lightbox.innerHTML = `<div class="lightbox-content"><img src="${src}" alt="" /><span class="lightbox-close">&times;</span></div>`;
      document.body.appendChild(lightbox);
      const closeBtn = lightbox.querySelector(".lightbox-close");
      closeBtn.addEventListener("click", () => {
        lightbox.remove();
      });
    });
  });
}