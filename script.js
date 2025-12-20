/* ================= ELEMENT ================= */
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll("nav a");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

/* ================= SCROLL EFFECT + ACTIVE NAV ================= */
window.addEventListener("scroll", () => {
  let current = "";
  const triggerPoint = window.scrollY + window.innerHeight * 0.5;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (triggerPoint >= sectionTop) {
      current = section.getAttribute("id");
    }

    if (window.scrollY > sectionTop + sectionHeight * 0.5) {
      section.classList.add("blur");
    } else {
      section.classList.remove("blur");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* ================= HAMBURGER TOGGLE ================= */
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("show");
});

/* ================= NAV LINK CLICK ================= */
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));

    target.scrollIntoView({ behavior: "smooth" });

    navMenu.classList.remove("show");
    hamburger.classList.remove("active");
  });
});

/* ================= TYPING EFFECT ================= */
const texts = ["New Experience", "Learning Opportunity", "Growth Journey"];
const typingElement = document.getElementById("typing-text");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingEffect() {
  const currentText = texts[textIndex];

  if (!isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      setTimeout(() => isDeleting = true, 1200);
    }
  } else {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }
  }

  setTimeout(typingEffect, isDeleting ? 60 : 100);
}

typingEffect();

