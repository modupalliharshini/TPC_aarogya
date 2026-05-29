/**
 * Aarogya Yoga - Interactive Controls
 * Premium interactions in clean Vanilla Javascript
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navigation Header
    const header = document.querySelector('.site-header');
    const scrollThreshold = 50;

    const checkScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('is-sticky');
        } else {
            header.classList.remove('is-sticky');
        }
    };

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check in case of page refresh

    // 2. Mobile Responsive Menu
    const hamburger = document.querySelector('.hamburger-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Create navigation overlay mask dynamically if it doesn't exist
    let navOverlay = document.querySelector('.nav-overlay');
    if (!navOverlay) {
        navOverlay = document.createElement('div');
        navOverlay.className = 'nav-overlay';
        document.body.appendChild(navOverlay);
    }

    const toggleMenu = () => {
        const isActive = navMenu.classList.toggle('is-active');
        hamburger.classList.toggle('is-active');
        navOverlay.classList.toggle('is-active');
        
        // Prevent body scrolling when menu is active
        document.body.style.overflow = isActive ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', toggleMenu);

    // Close menu when clicking links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('is-active')) {
                toggleMenu();
            }
        });
    });

    // 3. Highlight Active Navigation Item
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === pageName || (pageName === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 4. Video Lightbox Modal
    const playBtn = document.querySelector('.play-btn');
    
    // Create video lightbox elements dynamically
    let videoLightbox = document.querySelector('.video-lightbox');
    if (!videoLightbox) {
        videoLightbox = document.createElement('div');
        videoLightbox.className = 'video-lightbox';
        videoLightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Close video">&times;</button>
            <div class="lightbox-content">
                <iframe 
                    src="" 
                    title="Yoga Video Player" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
        `;
        document.body.appendChild(videoLightbox);
    }

    const iframe = videoLightbox.querySelector('iframe');
    const closeBtn = videoLightbox.querySelector('.lightbox-close');

    // Reference YouTube video URL (serene yoga session)
    const videoUrl = "https://www.youtube.com/embed/v7AYKJD63-0?autoplay=1"; 

    if (playBtn) {
        playBtn.addEventListener('click', (e) => {
            e.preventDefault();
            iframe.src = videoUrl;
            videoLightbox.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        });
    }

    const closeVideo = () => {
        videoLightbox.classList.remove('is-open');
        iframe.src = '';
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeVideo);
    videoLightbox.addEventListener('click', (e) => {
        if (e.target === videoLightbox) {
            closeVideo();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoLightbox.classList.contains('is-open')) {
            closeVideo();
        }
    });

    // 5. Dynamic Form Submit Alert Functions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Check newsletter submission
            if (form.classList.contains('newsletter-form') || form.id === 'newsletter-form') {
                const emailInput = form.querySelector('input[type="email"]');
                if (emailInput && emailInput.value.trim() !== "") {
                    showFormFeedback("Thank you! You have successfully subscribed to the Aarogya Yoga newsletter.");
                    emailInput.value = "";
                }
                return;
            }

            // Check feedback reviews form
            if (form.classList.contains('testimonial-form') || form.id === 'testimonial-form') {
                showFormFeedback("Thank you! Your testimonial has been received and will be posted after approval.");
                form.reset();
                return;
            }

            // Check contact form
            if (form.classList.contains('contact-form') || form.id === 'contact-form') {
                showFormFeedback("Your message has been sent successfully! Our instructors will respond to you shortly.");
                form.reset();
                return;
            }
        });
    });

    function showFormFeedback(message) {
        // Create custom alert element dynamically for visual excellence
        const feedbackAlert = document.createElement('div');
        feedbackAlert.style.position = 'fixed';
        feedbackAlert.style.bottom = '2rem';
        feedbackAlert.style.right = '2rem';
        feedbackAlert.style.backgroundColor = '#1a1a1a';
        feedbackAlert.style.color = '#ffffff';
        feedbackAlert.style.padding = '1.25rem 2rem';
        feedbackAlert.style.borderRadius = '8px';
        feedbackAlert.style.boxShadow = '0 10px 30px rgba(0,0,0,0.25)';
        feedbackAlert.style.zIndex = '3000';
        feedbackAlert.style.fontFamily = 'Lato, sans-serif';
        feedbackAlert.style.fontSize = '0.95rem';
        feedbackAlert.style.borderLeft = '4px solid #cb9274';
        feedbackAlert.style.opacity = '0';
        feedbackAlert.style.transform = 'translateY(20px)';
        feedbackAlert.style.transition = 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        
        feedbackAlert.innerText = message;
        document.body.appendChild(feedbackAlert);
        
        // Trigger animations
        setTimeout(() => {
            feedbackAlert.style.opacity = '1';
            feedbackAlert.style.transform = 'translateY(0)';
        }, 100);
        
        // Dismiss after 4 seconds
        setTimeout(() => {
            feedbackAlert.style.opacity = '0';
            feedbackAlert.style.transform = 'translateY(20px)';
            setTimeout(() => {
                feedbackAlert.remove();
            }, 400);
        }, 4000);
    }
});
