/* ================================
   COLOSSEUM - PREMIUM JAVASCRIPT
   ================================ */

// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const lightbox = document.getElementById('lightbox');
const heroBackground = document.getElementById('heroBackground');
const floatingElement = document.getElementById('floatingElement');

// Gallery images data with filter effects
const galleryImages = [
    { src: 'image/Colosseum Sunset View.jpeg', title: 'Colosseum at Sunset', filter: 'none' },
    { src: 'image/Coliseu, Roma, Itália.jpeg', title: 'Colosseum Roma Italia', filter: 'brightness(1.05) saturate(1.2)' },
    { src: 'image/Ancient Rome Colosseum Print - Imperial History Wall Art (Digital Download).jpeg', title: 'Ancient Rome Imperial History', filter: 'sepia(0.2) contrast(1.15)' },
    { src: 'image/_ (1).jpeg', title: 'Colosseum Historic View', filter: 'brightness(1.1) contrast(1.1)' },
    { src: 'image/_ (25).jpeg', title: 'Ancient Architecture Detail', filter: 'contrast(1.2) saturate(0.95)' },
    { src: 'image/Inside Colosseum.jpeg', title: 'Inside the Colosseum', filter: 'brightness(1.05) contrast(1.1)' },
];

let currentImageIndex = 0;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeScrollAnimations();
    initializeParallax();
    initializeCounterAnimation();
    initializeSmoothScroll();
    initializeLightboxButtons();
});

// ===== LIGHTBOX BUTTON INITIALIZATION =====
function initializeLightboxButtons() {
    // Get buttons
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const closeBtn = document.querySelector('.lightbox-close');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('Previous button clicked via event listener');
            previousImage();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('Next button clicked via event listener');
            nextImage();
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('Close button clicked via event listener');
            closeLightbox();
        });
    }
    
    console.log('Lightbox buttons initialized:', {
        prevBtn: !!prevBtn,
        nextBtn: !!nextBtn,
        closeBtn: !!closeBtn
    });
}

// ===== NAVIGATION FUNCTIONALITY =====
function initializeNavigation() {
    // Hamburger menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Navbar scroll effect
    window.addEventListener('scroll', updateNavbarStyle);
}

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

function updateNavbarStyle() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ===== SMOOTH SCROLL NAVIGATION =====
function scrollToSection(sectionId) {
    const element = document.querySelector(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        closeMobileMenu();
    }
}

function initializeSmoothScroll() {
    // Smooth scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== PARALLAX EFFECT =====
function initializeParallax() {
    window.addEventListener('scroll', updateParallax);
}

function updateParallax() {
    const scrollPos = window.scrollY;
    const heroSection = document.querySelector('.hero');
    
    if (heroBackground) {
        // Parallax background movement
        heroBackground.style.transform = `translateY(${scrollPos * 0.5}px)`;
    }

    // Parallax floating elements
    if (floatingElement) {
        floatingElement.style.transform = `translate(0, ${scrollPos * 0.3}px)`;
    }
}

// ===== SCROLL REVEAL ANIMATIONS =====
function initializeScrollAnimations() {
    // Create Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation classes based on data attributes
                const element = entry.target;
                
                if (element.hasAttribute('data-aos')) {
                    const animationType = element.getAttribute('data-aos');
                    const delay = element.getAttribute('data-aos-delay') || '0';
                    
                    // Apply animation
                    element.style.animation = `${getAnimationName(animationType)} 0.6s ease-out ${delay}ms forwards`;
                    element.style.opacity = '0';
                    
                    // Add class for styling if needed
                    element.classList.add('animated');
                }
                
                // Stop observing once animated
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(element => {
        observer.observe(element);
    });

    // Observe cards and other elements for animation
    observeElementsForAnimation();
}

function getAnimationName(type) {
    const animations = {
        'fade-up': 'fadeInUp',
        'fade-down': 'fadeInDown',
        'fade-right': 'fadeInRight',
        'fade-left': 'fadeInLeft',
        'zoom-in': 'zoomIn',
        'scale-up': 'scaleInAnimation'
    };
    return animations[type] || 'fadeInUp';
}

// Helper function to observe elements for scroll animation
function observeElementsForAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Observe cards
    document.querySelectorAll('.fact-card, .testimonial-card, .timeline-content-box').forEach(element => {
        observer.observe(element);
    });
}

// ===== COUNTER ANIMATION =====
function initializeCounterAnimation() {
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                if (element.hasAttribute('data-target')) {
                    animateCounter(element);
                }
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fact-number').forEach(element => {
        observer.observe(element);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    const startValue = 0;

    function updateCounter() {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuad = 1 - Math.pow(1 - progress, 2);
        const currentValue = Math.floor(startValue + (target - startValue) * easeOutQuad);
        
        // Format number with commas if needed
        element.textContent = currentValue.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

// ===== GALLERY & LIGHTBOX =====
function openLightbox(index) {
    console.log('Opening lightbox with index:', index);
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    console.log('Closing lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
    console.log('Updating lightbox image to index:', currentImageIndex);
    const lightboxImage = document.querySelector('.lightbox-image');
    const image = galleryImages[currentImageIndex];
    
    if (!image) {
        console.error('Image not found at index:', currentImageIndex);
        return;
    }
    
    console.log('Loading image:', image.src, image.title, 'Filter:', image.filter);
    
    // Update counter
    const currentNumberElement = document.getElementById('currentImageNumber');
    const totalImagesElement = document.getElementById('totalImages');
    if (currentNumberElement) {
        currentNumberElement.textContent = currentImageIndex + 1;
    }
    if (totalImagesElement) {
        totalImagesElement.textContent = galleryImages.length;
    }
    
    // Clear previous content
    lightboxImage.innerHTML = '';
    lightboxImage.style.background = 'transparent';
    
    // Create image container with title
    const container = document.createElement('div');
    container.style.textAlign = 'center';
    container.style.width = '100%';
    
    // Create and add image element
    const imgElement = document.createElement('img');
    imgElement.src = image.src;
    imgElement.alt = image.title;
    imgElement.style.width = '100%';
    imgElement.style.height = '100%';
    imgElement.style.objectFit = 'contain';
    imgElement.style.filter = image.filter;
    imgElement.style.transition = 'all 0.3s ease';
    
    // Create title element
    const titleElement = document.createElement('div');
    titleElement.textContent = image.title;
    titleElement.style.color = 'white';
    titleElement.style.fontSize = '1.5rem';
    titleElement.style.marginTop = '20px';
    titleElement.style.fontWeight = 'bold';
    titleElement.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
    
    imgElement.onerror = function() {
        console.error('Failed to load image:', image.src);
    };
    
    imgElement.onload = function() {
        console.log('Image loaded successfully');
    };
    
    container.appendChild(imgElement);
    container.appendChild(titleElement);
    lightboxImage.appendChild(container);
}

function nextImage() {
    console.log('Next image clicked. Current index:', currentImageIndex);
    
    // Add fade out effect
    const lightboxImage = document.querySelector('.lightbox-image');
    lightboxImage.style.opacity = '0.5';
    
    setTimeout(() => {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        console.log('New index:', currentImageIndex);
        updateLightboxImage();
        lightboxImage.style.opacity = '1';
    }, 150);
}

function previousImage() {
    console.log('Previous image clicked. Current index:', currentImageIndex);
    
    // Add fade out effect
    const lightboxImage = document.querySelector('.lightbox-image');
    lightboxImage.style.opacity = '0.5';
    
    setTimeout(() => {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        console.log('New index:', currentImageIndex);
        updateLightboxImage();
        lightboxImage.style.opacity = '1';
    }, 150);
}

// Make functions globally available
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.nextImage = nextImage;
window.previousImage = previousImage;

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            previousImage();
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    }
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// ===== ADVANCED SCROLL EFFECTS =====
// Smooth scroll behavior enhancement
window.addEventListener('wheel', (e) => {
    // Custom scroll easing can be added here if needed
}, { passive: true });

// Add scroll-triggered stagger animations for multiple elements
function staggerElements(selector, delay = 100) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((element, index) => {
        const animationDelay = index * delay;
        element.style.animationDelay = `${animationDelay}ms`;
    });
}

// Initialize stagger animations
document.addEventListener('DOMContentLoaded', () => {
    staggerElements('.fact-card', 150);
    staggerElements('.testimonial-card', 150);
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handler
const debouncedScroll = debounce(updateParallax, 10);
window.addEventListener('scroll', debouncedScroll, { passive: true });

// ===== INTERSECTION OBSERVER FOR LAZY LOADING =====
// Can be used for image loading optimization
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
    }
}

// ===== UTILITY FUNCTIONS =====
// Get current scroll position
function getCurrentScrollPosition() {
    return window.scrollY || window.pageYOffset;
}

// Check if element is in viewport
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// Smooth scroll to specific position
function scrollToPosition(position) {
    window.scrollTo({
        top: position,
        behavior: 'smooth'
    });
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Add focus management for keyboard navigation
document.addEventListener('keydown', (e) => {
    // Tab navigation through interactive elements
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'a, button, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// ===== DYNAMIC STYLING UTILITIES =====
// Add utility function to apply dynamic styles
function applyDynamicStyles() {
    // Apply gradient backgrounds
    const gradientElements = document.querySelectorAll('[data-gradient]');
    gradientElements.forEach(element => {
        const gradient = element.getAttribute('data-gradient');
        element.style.background = gradient;
    });
}

// ===== DOCUMENT READY ENHANCEMENTS =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        applyDynamicStyles();
        initializeLazyLoading();
    });
} else {
    applyDynamicStyles();
    initializeLazyLoading();
}

// ===== PERFORMANCE MONITORING =====
// Monitor page performance metrics
function logPerformanceMetrics() {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page Load Time:', pageLoadTime, 'ms');
    }
}

window.addEventListener('load', () => {
    logPerformanceMetrics();
});

// ===== MOBILE GESTURE SUPPORT =====
let touchStartX = 0;
let touchEndX = 0;

function handleGesture() {
    if (touchEndX < touchStartX - 50 && lightbox.classList.contains('active')) {
        nextImage(); // Swipe left -> next image
    }
    if (touchEndX > touchStartX + 50 && lightbox.classList.contains('active')) {
        previousImage(); // Swipe right -> previous image
    }
}

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
}, false);

// ===== SCROLL PROGRESS INDICATOR =====
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    // Could be used to update a progress bar
    // document.querySelector('.progress-bar').style.width = scrollPercent + '%';
}

window.addEventListener('scroll', debounce(updateScrollProgress, 10), { passive: true });

// ===== ANIMATION KEYFRAME DEFINITIONS IN JS =====
// These are additional keyframes that can be injected for dynamic animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInRight {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .animated {
        animation-fill-mode: forwards;
    }
`;
document.head.appendChild(style);

// ===== DEBUG MODE (Remove in production) =====
const DEBUG = false;

function debugLog(message, data = null) {
    if (DEBUG) {
        console.log(`[COLOSSEUM] ${message}`, data);
    }
}

// Log initialization
debugLog('Colosseum Website Initialized');
debugLog('DOM Elements Loaded', {
    navbar: !!navbar,
    lightbox: !!lightbox,
    hamburger: !!hamburger
});

// ===== FINAL INITIALIZATION =====
console.log('Welcome to The Magnificent Colosseum Website');
console.log('A premium historical experience powered by pure HTML, CSS, and JavaScript');
