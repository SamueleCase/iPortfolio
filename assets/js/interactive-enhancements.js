// Enhanced Interactive Effects System

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Enhanced Mouse Trail Effect
function initCursorTrail() {
    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.7) { // Only create trail 30% of the time for performance
                const trail = document.createElement('div');
                trail.className = 'cursor-trail';
                trail.style.left = e.clientX + 'px';
                trail.style.top = e.clientY + 'px';
                document.body.appendChild(trail);

                setTimeout(() => {
                    trail.remove();
                }, 800);
            }
        });
    }
}

// Parallax Effect on Scroll
function initParallax() {
    const parallaxElements = document.querySelectorAll('.hero-image, .about-photo');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const offset = scrolled * speed;
            element.style.transform = `translateY(${offset}px)`;
        });
    });
}

// Enhanced Ripple Effect
function initRippleEffect() {
    const rippleElements = document.querySelectorAll('.btn, .filter-btn, .portfolio-item');

    rippleElements.forEach(element => {
        element.classList.add('ripple');
    });
}

// Animated Gradient Text
function initGradientText() {
    const gradientTargets = document.querySelectorAll('.text-pink, .hero-content .subtitle');

    gradientTargets.forEach(element => {
        element.classList.add('gradient-text');
    });
}

// Ambient Glow on Cards
function initAmbientGlow() {
    const glowCards = document.querySelectorAll('.service-card, .stat-item');

    glowCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('ambient-glow');
        }, index * 100);
    });
}

// Interactive Background Response to Mouse
function initInteractiveBackground() {
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        section.addEventListener('mousemove', (e) => {
            const rect = section.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;

            section.style.backgroundImage = `
                radial-gradient(circle at ${xPercent}% ${yPercent}%,
                    rgba(209, 156, 161, 0.12) 0%,
                    transparent 50%)
            `;
        });

        section.addEventListener('mouseleave', () => {
            section.style.backgroundImage = '';
        });
    });
}

// Enhanced Card Hover Effects
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .portfolio-item, .skill-item, .stat-item');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            this.style.setProperty('--mouse-x', `${x}px`);
            this.style.setProperty('--mouse-y', `${y}px`);
        });

        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateX = ((y / rect.height) - 0.5) * 10;
            const rotateY = ((x / rect.width) - 0.5) * -10;

            this.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-12px)
                scale(1.02)
            `;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// Smooth Reveal on Scroll with Stagger
function initSmoothReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll('.service-card, .portfolio-item, .skill-item');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
}

// Dynamic Background Color Based on Section
function initDynamicSectionColors() {
    const sections = document.querySelectorAll('section[id]');

    const sectionColors = {
        hero: 'rgba(255, 255, 255, 0.8)',
        about: 'rgba(249, 232, 234, 0.5)',
        services: 'rgba(255, 255, 255, 0.7)',
        portfolio: 'rgba(244, 212, 214, 0.5)',
        skills: 'rgba(255, 255, 255, 0.7)',
        testimonials: 'rgba(249, 232, 234, 0.5)',
        contact: 'rgba(255, 255, 255, 0.7)'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                const color = sectionColors[sectionId];

                if (color) {
                    document.body.style.background = `
                        linear-gradient(135deg,
                            ${color} 0%,
                            rgba(254, 254, 254, 0.85) 100%)
                    `;
                }
            }
        });
    }, {
        threshold: 0.5
    });

    sections.forEach(section => observer.observe(section));
}

// Enhanced Portfolio Filter Animation
function enhancePortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            portfolioItems.forEach((item, index) => {
                item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';

                setTimeout(() => {
                    if (filter === '*' || item.classList.contains(filter)) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.display = 'none';
                    }
                }, index * 30);
            });
        });
    });
}

// Performance Monitor
function monitorPerformance() {
    if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.name === 'first-contentful-paint') {
                    console.log('FCP:', entry.startTime);

                    if (entry.startTime > 2500) {
                        // Reduce animations if performance is poor
                        document.documentElement.style.setProperty('--animation-speed', '0.3');
                        document.documentElement.style.setProperty('--animation-intensity', '0.5');
                    }
                }
            }
        });

        observer.observe({ entryTypes: ['paint', 'largest-contentful-paint'] });
    }
}

// Initialize All Enhancements
function initAllEnhancements() {
    // Check if animations should be enabled
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        initScrollProgress();
        initCursorTrail();
        initParallax();
        initRippleEffect();
        initGradientText();
        initAmbientGlow();
        initInteractiveBackground();
        initCardHoverEffects();
        initSmoothReveal();
        enhancePortfolioFilters();
    }

    monitorPerformance();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllEnhancements);
} else {
    initAllEnhancements();
}

// Export for manual initialization if needed
window.InteractiveEnhancements = {
    initScrollProgress,
    initCursorTrail,
    initParallax,
    initRippleEffect,
    initGradientText,
    initAmbientGlow,
    initInteractiveBackground,
    initCardHoverEffects,
    initSmoothReveal,
    enhancePortfolioFilters
};
