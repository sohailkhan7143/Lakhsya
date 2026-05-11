// MOBILE MENU
const navToggle = document.getElementById("nav-tog");
const navLinks = document.querySelector(".nav-links");


// ACTIVE NAV + HEADER + REVEAL (ALL IN ONE SCROLL)
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-link");
const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
const header = document.querySelector(".header");
const fbIcon = document.getElementById("fbIcon");
const instaIcon = document.getElementById("instaIcon");
const services = document.getElementById("services");


let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    console.log("scroll")
  const currentScrollY = window.scrollY;

  // ✅ HEADER BACKGROUND FIX (MOST IMPORTANT)
  header.classList.toggle("scrolled", currentScrollY > 50);

  // ✅ ACTIVE NAV LINK
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (currentScrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  links.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

   // 🔥 ICON SWITCH
  if (currentScrollY > 50) {
    fbIcon.src = "images/facebook_black.png";
    instaIcon.src = "images/instagram_black.png";
  } else {
    fbIcon.src = "images/facebook_white.png";
    instaIcon.src = "images/instagram_white.png";
  }

  // ✅ SCROLL ANIMATION (DOWN ONLY)
  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (currentScrollY > lastScrollY) {
      if (elementTop < windowHeight - 80) {
        el.classList.add("active");
      }
    }
  }); 

  lastScrollY = currentScrollY;
});

// run once
window.dispatchEvent(new Event("scroll"));