// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navbar = document.getElementById('navbar');



// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animated Counter for Hero Stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const increment = target / 100;
        let count = 0;
        
        const updateCounter = () => {
            if (count < target) {
                count += increment;
                counter.textContent = Math.floor(count).toLocaleString() + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero section is visible
const heroSection = document.querySelector('.hero');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

observer.observe(heroSection);

// Testimonials Slider
class TestimonialSlider {
    constructor() {
        this.currentSlide = 0;
        this.testimonials = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.dot');
        
        this.init();
    }
    
    init() {
        // Set up dot click events
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });
        
        // Auto-play slider
        this.autoPlay();
    }
    
    goToSlide(slideIndex) {
        // Hide current slide
        this.testimonials[this.currentSlide].classList.remove('active');
        this.dots[this.currentSlide].classList.remove('active');
        
        // Show new slide
        this.currentSlide = slideIndex;
        this.testimonials[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.testimonials.length;
        this.goToSlide(nextIndex);
    }
    
    autoPlay() {
        setInterval(() => {
            this.nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
}

// Initialize testimonial slider
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialSlider();
});

// Category Cards Click Animation
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // Here you could filter products by category
        console.log('Category selected:', category);
        
        // Smooth scroll to products section
        document.getElementById('products').scrollIntoView({ 
            behavior: 'smooth' 
        });
    });
});

// Product Card Interactions
document.querySelectorAll('.btn-rent').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        const productPrice = productCard.querySelector('.price').textContent;
        
        // Add loading state
        this.classList.add('loading');
        this.textContent = 'Processing...';
        
        // Simulate booking process
        setTimeout(() => {
            this.classList.remove('loading');
            this.innerHTML = '<i class="fas fa-check"></i> Booked!';
            this.style.background = 'linear-gradient(135deg, #10B981, #059669)';
            
            // Show success message
            showNotification(`Successfully booked ${productName} for ${productPrice}/day!`, 'success');
            
            // Reset button after 3 seconds
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-calendar-alt"></i> Rent Now';
                this.style.background = 'linear-gradient(135deg, #3B82F6, #06B6D4)';
            }, 3000);
        }, 2000);
    });
});

// Search Functionality
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

function performSearch() {
    const query = searchInput.value.trim();
    
    if (query) {
        // Add loading state
        searchBtn.classList.add('loading');
        searchBtn.textContent = 'Searching...';
        
        // Simulate search
        setTimeout(() => {
            searchBtn.classList.remove('loading');
            searchBtn.textContent = 'Search';
            
            // Scroll to products section
            document.getElementById('products').scrollIntoView({ 
                behavior: 'smooth' 
            });
            
            showNotification(`Searching for "${query}"...`, 'info');
        }, 1500);
    }
}

searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Scroll Animation for Elements
const animateOnScrollElements = document.querySelectorAll('.product-card, .category-card, .step-card');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll', 'animated');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

animateOnScrollElements.forEach(el => {
    el.classList.add('animate-on-scroll');
    scrollObserver.observe(el);
});

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: 'linear-gradient(135deg, #10B981, #059669)',
        error: 'linear-gradient(135deg, #EF4444, #DC2626)',
        warning: 'linear-gradient(135deg, #F59E0B, #D97706)',
        info: 'linear-gradient(135deg, #3B82F6, #1E40AF)'
    };
    return colors[type] || colors.info;
}

// Smooth scrolling for anchor links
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

// View All Products button
document.querySelector('.btn-view-all').addEventListener('click', function() {
    this.classList.add('loading');
    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    
    setTimeout(() => {
        this.classList.remove('loading');
        this.innerHTML = 'View All Products <i class="fas fa-arrow-right"></i>';
        showNotification('Loading more products...', 'info');
    }, 1500);
});

// Enhanced Search with Autocomplete Simulation
const searchSuggestions = [
    'Camera', 'Laptop', 'Drill', 'Bike', 'Furniture', 'Tools', 'Electronics',
    'Sports Equipment', 'Power Tools', 'Gaming Setup', 'Photography Equipment',
    'Appliances', 'Coffee Machine', 'Party', 'Events', 'Speaker', 'DJ Speaker'
];

searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    
    // Remove existing suggestions
    const existingSuggestions = document.querySelector('.search-suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
    
    if (query.length > 1) {
        const filteredSuggestions = searchSuggestions.filter(suggestion => 
            suggestion.toLowerCase().includes(query)
        );
        
        if (filteredSuggestions.length > 0) {
            const suggestionsContainer = document.createElement('div');
            suggestionsContainer.className = 'search-suggestions';
            suggestionsContainer.style.cssText = `
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                border-radius: 10px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.1);
                z-index: 1000;
                margin-top: 5px;
                overflow: hidden;
            `;
            
            filteredSuggestions.slice(0, 5).forEach(suggestion => {
                const suggestionItem = document.createElement('div');
                suggestionItem.textContent = suggestion;
                suggestionItem.style.cssText = `
                    padding: 12px 20px;
                    cursor: pointer;
                    border-bottom: 1px solid #f0f0f0;
                    transition: background-color 0.2s ease;
                `;
                
                suggestionItem.addEventListener('click', () => {
                    searchInput.value = suggestion;
                    suggestionsContainer.remove();
                    performSearch();
                });
                
                suggestionItem.addEventListener('mouseenter', () => {
                    suggestionItem.style.backgroundColor = '#f8f9fa';
                });
                
                suggestionItem.addEventListener('mouseleave', () => {
                    suggestionItem.style.backgroundColor = '';
                });
                
                suggestionsContainer.appendChild(suggestionItem);
            });
            
            this.parentNode.style.position = 'relative';
            this.parentNode.appendChild(suggestionsContainer);
        }
    }
});

// Click outside to close suggestions
document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-box')) {
        const suggestions = document.querySelector('.search-suggestions');
        if (suggestions) {
            suggestions.remove();
        }
    }
});

// Add some visual feedback for page loading
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add a subtle entrance animation
    const elements = document.querySelectorAll('.hero-content, .nav-container');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

