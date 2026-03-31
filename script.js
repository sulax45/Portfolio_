const phrases = [
    "A Civil Engineer",
    "A CAD & 3D Modeling Expert",
    "A Passionate Educator",
    "An Innovative Problem Solver"
];

let currentPhraseIndex = 0;
let isDeleting = false;
let currentText = '';
const typingElement = document.getElementById('typing-text');
const typeSpeed = 100;
const deleteSpeed = 50;
const delayBetweenPhrases = 2000;

function type() {
    const fullText = phrases[currentPhraseIndex];

    if (isDeleting) {
        currentText = fullText.substring(0, currentText.length - 1);
    } else {
        currentText = fullText.substring(0, currentText.length + 1);
    }

    typingElement.textContent = currentText;

    let speed = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && currentText === fullText) {
        speed = delayBetweenPhrases;
        isDeleting = true;
    } else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        speed = 500;
    }

    setTimeout(type, speed);
}

// Start typing effect on load
document.addEventListener('DOMContentLoaded', () => {
    if (phrases.length > 0) {
        setTimeout(type, 1000);
    }
});

// Navbar Scroll Effect & Mobile Menu
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
});

// Scroll Reveal Animation via Intersection Observer
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target); 
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));


