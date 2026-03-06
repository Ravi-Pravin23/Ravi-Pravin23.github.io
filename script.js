// Typing Effect for Hero Section
const phrases = [
    "Intelligent Systems",
    "Java Developer",
    "ML Enthusiast",
    "Automation Builder"
];

let currentPhraseIndex = 0;
let isDeleting = false;
let currentText = '';
let typeSpeed = 100;

function typeWriter() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;

    const fullPhrase = phrases[currentPhraseIndex];

    if (isDeleting) {
        currentText = fullPhrase.substring(0, currentText.length - 1);
        typeSpeed = 50; // Delete faster
    } else {
        currentText = fullPhrase.substring(0, currentText.length + 1);
        typeSpeed = 100; // Type normal speed
    }

    typewriterElement.textContent = currentText;

    let delay = typeSpeed;

    // Pause at the end of typing a phrase
    if (!isDeleting && currentText === fullPhrase) {
        delay = 2000;
        isDeleting = true;
    } 
    // Moving to next phrase after deleting
    else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        delay = 500;
    }

    setTimeout(typeWriter, delay);
}


// Scroll Reveal Animation (Intersection Observer)
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    // Fallback if IntersectionObserver isn't supported
    if (!window.IntersectionObserver) {
        reveals.forEach(reveal => reveal.classList.add('active'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the bottom
    });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}


// Sticky Navbar Effect on Scroll
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 15, 29, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.background = 'rgba(10, 15, 29, 0.85)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '0';
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            // Note: For a production site, you'd add a CSS class to handle mobile menu visibility
            // This is a simple toggle logic placeholder
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.right = '0';
                navLinks.style.background = 'var(--bg-secondary)';
                navLinks.style.padding = '20px';
                navLinks.style.borderRadius = '0 0 10px 10px';
                navLinks.style.border = '1px solid var(--glass-border)';
            }
        });
    }
}


// Initialize all scripts when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Start typing effect
    setTimeout(typeWriter, 1000);
    
    // Initialize scroll reveals
    revealOnScroll();
    
    // Initialize navbar effects
    initNavbar();
});
