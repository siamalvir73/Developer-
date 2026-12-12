// ===========================
// TYPING ANIMATION
// ===========================

const typingElement = document.querySelector(".typing-text");

const words = [
    "Developer",
    "Web Designer",
    "Creative Thinker"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}


// ===========================
// TYPING ANIMATION
// ===========================

const typingElement = document.querySelector(".typing-text");

const roles = [
    "AI Developer",
    "Web Developer",
    "UI/UX Designer",
    "Electrical Engineer",
    "Innovation Creator"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        speed = 1500;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ===========================
// MOBILE NAVBAR
// ===========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");
            menuToggle.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

}


// ===========================
// CONSOLE MESSAGE
// ===========================

console.log("Abdullah Al Kafi Portfolio Loaded Successfully!");


// Close menu after clicking a link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// ===========================
// CONSOLE MESSAGE
// ===========================

console.log("Abdullah Al Kafi Portfolio Loaded Successfully!");
const roles = [
    "AI Developer",
    "Web & UI/UX Developer",
    "Electrical Engineer",
    "Innovation Creator"
];