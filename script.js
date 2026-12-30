// Open and close the mobile navigation menu
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
    });
});

// Switch between white (light) and black (dark) backgrounds
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀ Light";
    } else {
        themeButton.textContent = "🌙 Dark";
    }
});

// A small typing animation in the home section
const words = ["IT Student", "Web Developer", "Tech Enthusiast"];
let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeText() {
    const typingText = document.getElementById("typingText");
    const word = words[wordIndex];

    if (deleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    typingText.textContent = word.substring(0, letterIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && letterIndex === word.length) {
        deleting = true;
        speed = 1000;
    } else if (deleting && letterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 300;
    }

    setTimeout(typeText, speed);
}

typeText();

// Reveal each section when it appears on the screen
const sections = document.querySelectorAll(".section");

sections.forEach(function (section) {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.12 });

sections.forEach(function (section) {
    observer.observe(section);
});

// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
