// ========================================
// PARTICLES BACKGROUND
// ========================================
class Particle {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > this.canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > this.canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }

    draw() {
        this.ctx.fillStyle = `rgba(108, 92, 231, ${this.opacity})`;
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        this.ctx.fill();
    }
}

function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const canvas = document.createElement('canvas');
    particlesContainer.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    canvas.width = particlesContainer.offsetWidth;
    canvas.height = particlesContainer.offsetHeight;

    const particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas, ctx));
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        ctx.strokeStyle = 'rgba(108, 92, 231, 0.1)';
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = particlesContainer.offsetWidth;
        canvas.height = particlesContainer.offsetHeight;
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString('ru-RU');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('ru-RU');
        }
    }, 16);
}

function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// ========================================
// NAVIGATION
// ========================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

// ========================================
// FAQ ACCORDION
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');

    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// TILT EFFECT FOR CARDS
// ========================================
function initTiltEffect() {
    const cards = document.querySelectorAll('.feature-card, .game-item, .member-card, .stat-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ========================================
// TYPING EFFECT FOR HERO SLOGAN
// ========================================
function initTypingEffect() {
    const slogan = document.querySelector('.hero-slogan');
    if (!slogan) return;

    const text = slogan.textContent;
    slogan.textContent = '';
    slogan.style.borderRight = '2px solid var(--primary-color)';

    let i = 0;
    function type() {
        if (i < text.length) {
            slogan.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        } else {
            slogan.style.borderRight = 'none';
        }
    }

    // Start typing after a delay
    setTimeout(type, 1000);
}

// ========================================
// DISCORD LOGIN BUTTON
// ========================================
function initDiscordLogin() {
    const discordButtons = document.querySelectorAll('.btn-discord, .btn-join, .btn-footer-discord');
    
    discordButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Replace with your actual Discord invite link
            const discordInvite = 'https://discord.gg/your-invite-code';
            
            // Add UTM parameters for tracking
            const utmUrl = `${discordInvite}?utm_source=website&utm_medium=cta&utm_campaign=join`;
            
            window.open(utmUrl, '_blank');
        });
    });
}

// ========================================
// ACTIVE SECTION HIGHLIGHT
// ========================================
function initActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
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
}

// ========================================
// LOADING ANIMATION
// ========================================
function initLoadingAnimation() {
    document.addEventListener('DOMContentLoaded', () => {
        document.body.classList.add('loaded');
        
        // Trigger animations
        setTimeout(() => {
            initParticles();
            initCounters();
            initTypingEffect();
        }, 500);
    });
}

// ========================================
// GAME CARDS PARALLAX
// ========================================
function initGameCardsParallax() {
    const gameCards = document.querySelectorAll('.game-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        gameCards.forEach((card, index) => {
            const speed = (index + 1) * 0.05;
            card.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ========================================
// STATISTICS UPDATE SIMULATION
// ========================================
function simulateLiveStats() {
    const onlineCounter = document.querySelector('.stat-item:nth-child(2) .counter');
    const voiceCounter = document.querySelector('.stat-card:nth-child(4) .counter');
    
    if (!onlineCounter || !voiceCounter) return;

    setInterval(() => {
        // Simulate small changes in online count
        const currentOnline = parseInt(onlineCounter.getAttribute('data-target'));
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const newOnline = Math.max(0, currentOnline + change);
        
        onlineCounter.setAttribute('data-target', newOnline);
        onlineCounter.textContent = newOnline.toLocaleString('ru-RU');
        
        // Animate the change
        onlineCounter.style.transform = 'scale(1.1)';
        setTimeout(() => {
            onlineCounter.style.transform = 'scale(1)';
        }, 200);
    }, 5000);
}

// ========================================
// MEMBER LEVELS ANIMATION
// ========================================
function initMemberLevels() {
    const levelBars = document.querySelectorAll('.level-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    levelBars.forEach(bar => {
        observer.observe(bar);
    });
}

// ========================================
// GRAPH BARS ANIMATION
// ========================================
function initGraphAnimation() {
    const bars = document.querySelectorAll('.bar-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const height = entry.target.parentElement.style.getPropertyValue('--height');
                entry.target.style.height = '0';
                
                setTimeout(() => {
                    entry.target.style.height = height;
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    bars.forEach(bar => {
        observer.observe(bar);
    });
}

// ========================================
// INITIALIZE ALL
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initLoadingAnimation();
    initNavigation();
    initFAQ();
    initScrollToTop();
    initTiltEffect();
    initDiscordLogin();
    initActiveSection();
    initMemberLevels();
    initGraphAnimation();
    
    // Optional features
    // initTypingEffect();
    // initGameCardsParallax();
    // simulateLiveStats();
});

// ========================================
// CONSOLE EASTER EGG
// ========================================
console.log('%c🎮 КИНОТЕАТР - ЛУЧШИЙ DISCORD СЕРВЕР! 🎮', 
    'font-size: 20px; font-weight: bold; color: #6c5ce7; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cПрисоединяйся к нам: https://discord.gg/your-invite-code', 
    'font-size: 14px; color: #00cec9;');
console.log('%cСделано с ❤️ для геймеров', 
    'font-size: 12px; color: #ff7675;');
