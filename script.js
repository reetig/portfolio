
// --- Core DOM Elements ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuButton = document.getElementById('mobile-menu-button');
const closeMenuButton = document.getElementById('close-menu-button');
const scrollToTopButton = document.getElementById('scrollToTop');

// Closes the mobile navigation menu.
 
function closeMobileMenu() {
    mobileMenu.classList.add('translate-x-full');
}


 //Toggles the content of the experience accordion items.
 
function toggleAccordion(contentId, headerElement) {
    const content = document.getElementById(contentId);
    const icon = headerElement.querySelector('i.fa-solid');
    
    const isOpen = content.classList.contains('active');

    // Close all other accordions
    document.querySelectorAll('.accordion-content.active').forEach(c => {
        c.classList.remove('active');
        const prevIcon = c.previousElementSibling.querySelector('i.fa-solid');
        // Ensure prevIcon exists before trying to access its classList
        if (prevIcon) {
            prevIcon.classList.remove('fa-minus');
            prevIcon.classList.add('fa-plus');
        }
    });

    // Open the selected one
    if (!isOpen) {
        content.classList.add('active');
        icon.classList.remove('fa-plus');
        icon.classList.add('fa-minus');
    } else {
        // If it was the only one open, it is now closed.
        content.classList.remove('active');
        icon.classList.remove('fa-minus');
        icon.classList.add('fa-plus');
    }
}

/**
 * Handles smooth scrolling when a navigation link is clicked.
 * This function is used to override the default jump behavior.
 * @param {Event} e - The click event.
 */
function handleSmoothScroll(e) {
    // Check if the link has a hash (i.e., it's a section link)
    if (this.hash && this.hash !== "") {
        e.preventDefault(); // Prevent default jump behavior
        
        const hash = this.hash;
        const targetElement = document.querySelector(hash);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth' // Enforce smooth scroll behavior
            });
        }
    }
}


// Sets up the header scroll tracking and button visibility.
 
function setupScrollObserver() {
    // Determine when the section is about 20% down from the top
    const options = {
        rootMargin: "-20% 0px -80% 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const sectionId = entry.target.id;
            const navElement = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
            
            if (navElement) {
                // Remove active class from all links first
                navLinks.forEach(link => link.classList.remove('active'));
                
                if (entry.isIntersecting) {
                    // Add active class to the intersecting section's link
                    navElement.classList.add('active');
                }
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Scroll to top button visibility logic
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollToTopButton.classList.remove('hidden', 'opacity-0');
            scrollToTopButton.classList.add('opacity-100');
        } else {
            scrollToTopButton.classList.remove('opacity-100');
            scrollToTopButton.classList.add('opacity-0');
            setTimeout(() => {
                scrollToTopButton.classList.add('hidden');
            }, 300); // Match transition duration
        }
    });
    
    // Scroll to top functionality
    // This uses the handleSmoothScroll logic implicitly
    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Initialization function called when the DOM is fully loaded.
 
document.addEventListener('DOMContentLoaded', function() {
    setupScrollObserver();

    // Attach global function to the window so it can be called from onclick in HTML
    window.toggleAccordion = toggleAccordion;
    window.closeMobileMenu = closeMobileMenu;

    // --- Add smooth scroll listener to all navigation links (Desktop/Mobile) ---
    navLinks.forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });
    
    // Also attach to the scroll-down link in the home section
    const scrollDownLink = document.querySelector('#home a[href^="#"]');
    if (scrollDownLink) {
        scrollDownLink.addEventListener('click', handleSmoothScroll);
    }
    // ----------------------------------------------------------------

    // Mobile menu event listeners
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });
    closeMenuButton.addEventListener('click', closeMobileMenu);
    
    // Handle clicking links inside the mobile menu to close it
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            // Apply smooth scroll logic
            handleSmoothScroll.call(link, e); 
            // Close menu after click
            closeMobileMenu(); 
        });
    });
});
