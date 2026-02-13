/**
 * Blue Business Template - Main JavaScript
 * =========================================
 * Interactive functionality for the small business website template.
 */

(function() {
    'use strict';

    /**
     * ========================================
     * 1. Navigation Scroll Effect
     * ========================================
     * Adds a scroll event listener to change 
     * navbar styling on scroll.
     */
    const navbar = document.getElementById('mainNav');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    /**
     * ========================================
     * 2. Smooth Scroll for Navigation Links
     * ========================================
     * Enables smooth scrolling when clicking
     * on anchor links in the navigation.
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only apply if href is not just "#"
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    // Close mobile menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                    
                    // Smooth scroll to target
                    const offsetTop = target.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /**
     * ========================================
     * 3. Active Navigation Highlighting
     * ========================================
     * Updates the active navigation link
     * based on current scroll position.
     */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    function updateActiveNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    /**
     * ========================================
     * 4. Contact Form Handling
     * ========================================
     * Handles form submission with basic
     * validation feedback.
     */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Basic validation (HTML5 validation handles most)
            if (firstName && lastName && email && subject && message) {
                // Show success message (replace with actual form handling)
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Message Sent!';
                submitBtn.classList.add('btn-success');
                submitBtn.classList.remove('btn-primary');
                
                // Reset form
                contactForm.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.classList.remove('btn-success');
                    submitBtn.classList.add('btn-primary');
                }, 3000);
                
                // Console log for demonstration
                console.log('Form submitted:', {
                    firstName,
                    lastName,
                    email,
                    subject,
                    message
                });
                
                // Alert for demonstration (replace with actual form handling)
                alert('Thank you for your message! We will get back to you soon.');
            }
        });
    }

    /**
     * ========================================
     * 5. Navbar Close on Outside Click
     * ========================================
     * Closes the mobile navbar when clicking
     * outside of it.
     */
    document.addEventListener('click', function(e) {
        const navbar = document.getElementById('mainNav');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        const navbarToggler = document.querySelector('.navbar-toggler');
        
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            if (!navbar.contains(e.target) || e.target === navbarToggler) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        }
    });

    /**
     * ========================================
     * 6. Image Error Handling
     * ========================================
     * Provides fallback for broken images.
     */
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://placehold.co/600x400/64748b/ffffff?text=Image+Not+Found';
            this.alt = 'Image placeholder';
        });
    });

    /**
     * ========================================
     * 7. Initialize
     * ========================================
     * Run initialization code when DOM is ready.
     */
    document.addEventListener('DOMContentLoaded', function() {
        console.log('Blue Business Template initialized successfully.');
    });

})();
