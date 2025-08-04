// Function to check if the current device is a mobile device
const isMobile = () => window.innerWidth < 768; // Tailwind's 'md' breakpoint

// Initialize AOS (Animate On Scroll) library
AOS.init({
    duration: 800,
    once: true,
    disable: isMobile()
});

// GSAP and ScrollTrigger initialization for smooth scrolling
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Select all navigation links that have the 'scroll-link' class.
const scrollLinks = document.querySelectorAll('.scroll-link');

// Loop through each navigation link to add a click event listener
scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        // This check prevents errors if a link points to a non-existent section
        if (targetSection) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: targetSection,
                    offsetY: 80 // Adjusted offset for the new header height
                },
                ease: "power2.inOut"
            });
        }

        if (isMobile()) {
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileMenuIcon = document.getElementById('mobile-menu-icon');
            mobileMenu.classList.add('-translate-x-full');
            mobileMenuIcon.classList.remove('fa-xmark');
            mobileMenuIcon.classList.add('fa-bars');
        }
    });
});

// Handle mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuIcon = document.getElementById('mobile-menu-icon');

mobileMenuButton.addEventListener('click', function() {
    mobileMenu.classList.toggle('-translate-x-full');
    mobileMenuIcon.classList.toggle('fa-bars');
    mobileMenuIcon.classList.toggle('fa-xmark');
});

// Handle contact form submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    showMessageBox(`Thank you, ${name}! Your message has been sent. We will get back to you shortly.`);
    this.reset();
});

// Function to show the custom message box
function showMessageBox(message) {
    const messageBox = document.getElementById('message-box');
    const messageContent = document.getElementById('message-content');
    messageContent.textContent = message;
    messageBox.classList.remove('hidden');
}

// Function to close the custom message box
function closeMessageBox() {
    const messageBox = document.getElementById('message-box');
    messageBox.classList.add('hidden');
}

// --- FIX PARA SA SIDEBAR ISSUE SA PAG-RESIZE ---
// Ito ay nakikinig sa pagbabago ng laki ng browser window
window.addEventListener('resize', () => {
    // Kung ang laki ng screen ay 768px o higit pa (desktop view)...
    if (window.innerWidth >= 768) {
        // ...at kung ang mobile menu ay nakabukas...
        if (mobileMenu && !mobileMenu.classList.contains('-translate-x-full')) {
            // ...awtomatiko itong isara.
            mobileMenu.classList.add('-translate-x-full');
            // At ibalik sa "bars" ang icon.
            mobileMenuIcon.classList.remove('fa-xmark');
            mobileMenuIcon.classList.add('fa-bars');
        }
    }
});