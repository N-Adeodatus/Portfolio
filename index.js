// Accessing the DOM elements
const menu = document.querySelector('.menu');
const navLinks = document.getElementById('navigation-links');
const links = document.querySelectorAll('#navigation-links li a');
const email = document.getElementById('email');
const emailError = document.getElementById('email-error');

// Switch hamburger menu with x icon
function srcSwitch() {
    if (menu.src === "https://uxwing.com/wp-content/themes/uxwing/download/editing-user-action/three-horizontal-lines-icon.svg") {
        menu.src = "https://www.svgrepo.com/show/499592/close-x.svg";
    } else {
        menu.src = "https://uxwing.com/wp-content/themes/uxwing/download/editing-user-action/three-horizontal-lines-icon.svg";
    }
}

// Listen for click event on the menu icon to switch between the hamburger menu icon and the X icon
menu.addEventListener('click', () => {
    navLinks.classList.toggle("active");
    srcSwitch();
});

// Listen to click on the link in the navigation to remove the active class on nav if clicked
links.forEach((link) => {
    link.addEventListener('click', (e) => {
        // Prevent default anchor behavior
        e.preventDefault();

        // Remove active class from all links
        links.forEach((l) => {
            l.classList.remove("active");
        });

        // Add active class to clicked link
        link.classList.add("active");

        // Get the target section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        // Smooth scroll to the target section
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        if (window.innerWidth < 768) {
            navLinks.classList.remove("active");
            srcSwitch();
        }
    });
});

// Add active class to the link corresponding to the current section when page loads
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#navigation-links li a');
    
    // Set initial active link based on hash or default to home
    const currentHash = window.location.hash || '#home';
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentHash) {
            link.classList.add('active');
        }
    });
    
    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

email.addEventListener('input', () => {
    if (!emailRegex.test(email.value)) {
        emailError.style.display = 'block';
    } else {
        emailError.style.display = 'none';
    }
});

// Prevent form submission if email is invalid (optional enhancement)
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    if (!emailRegex.test(email.value)) {
        e.preventDefault();
        emailError.style.display = 'block';
    } else {
        // If email is valid, prevent default form submission
        e.preventDefault();
        // Clear the form inputs
        form.reset();
        // Show success message
        alert('Message sent successfully!');
    }
});
