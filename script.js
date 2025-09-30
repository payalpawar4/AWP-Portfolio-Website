
// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animate on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Enhanced skill card interactions
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) scale(1.02)';
        card.style.background = 'rgba(255, 215, 0, 0.15)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.background = 'rgba(255, 255, 255, 0.05)';
    });
});

// Advanced project card interactions
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.03) rotateY(2deg)';
        card.style.boxShadow = '0 25px 50px rgba(255, 215, 0, 0.2)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1) rotateY(0deg)';
        card.style.boxShadow = 'none';
    });
});

// Course card interactions
document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) rotateX(5deg) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0deg) scale(1)';
    });
});

// Contact form submission with enhanced feedback
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const button = e.target.querySelector('button');
    const originalText = button.textContent;

    // Loading state
    button.textContent = 'Sending...';
    button.style.background = 'linear-gradient(135deg, #ffd700, #ffed4a)';
    button.style.color = '#0a0a0a';

    // Simulate sending
    setTimeout(() => {
        button.textContent = 'Message Sent! ✨';
        button.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = 'linear-gradient(135deg, #2c2c2c, #1a1a1a)';
            button.style.color = '#ffd700';
            e.target.reset();
        }, 2000);
    }, 1500);
});

// Dynamic geometric shapes animation
const shapes = document.querySelectorAll('.geometric-shape');
shapes.forEach((shape, index) => {
    setInterval(() => {
        const randomX = Math.random() * 20 + 80;
        const randomY = Math.random() * 20 + 10;
        shape.style.left = randomX + '%';
        shape.style.top = randomY + '%';
    }, 8000 + (index * 2000));
});

// Enhanced navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    if (window.scrollY > 100) {
        nav.style.background = `rgba(10, 10, 10, 0.95)`;
        nav.style.borderBottom = `2px solid rgba(255, 215, 0, ${Math.min(scrollPercent / 100, 0.5)})`;
    } else {
        nav.style.background = 'rgba(10, 10, 10, 0.9)';
        nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
});

// Typing effect for hero subtitle
const subtitle = document.querySelector('.hero .subtitle');
const text = subtitle.textContent;
subtitle.textContent = '';

setTimeout(() => {
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    typeWriter();
}, 1000);

// Add glitch effect to hero title on hover
const heroTitle = document.querySelector('.hero h1');
heroTitle.addEventListener('mouseenter', () => {
    heroTitle.style.textShadow = `
                2px 0 #ff0000,
                -2px 0 #00ffff,
                0 0 50px rgba(255, 215, 0, 0.5)
            `;
    setTimeout(() => {
        heroTitle.style.textShadow = '0 0 50px rgba(255, 215, 0, 0.3)';
    }, 200);
});

// Interactive cursor trail effect
let mouseX = 0;
let mouseY = 0;
let trails = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Create trail element
    const trail = document.createElement('div');
    trail.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: rgba(255, 215, 0, 0.6);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                left: ${mouseX}px;
                top: ${mouseY}px;
                transform: translate(-50%, -50%);
                animation: fadeOut 0.8s ease-out forwards;
            `;

    document.body.appendChild(trail);
    trails.push(trail);

    // Remove old trails
    if (trails.length > 10) {
        const oldTrail = trails.shift();
        if (oldTrail.parentNode) {
            oldTrail.parentNode.removeChild(oldTrail);
        }
    }

    // Auto cleanup
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 800);
});

// Add CSS for trail fade out animation
const style = document.createElement('style');
style.textContent = `
            @keyframes fadeOut {
                0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
            }
        `;
document.head.appendChild(style);

// Add loading animation on page load
window.addEventListener('load', () => {
    document.body.style.overflow = 'hidden';

    const loader = document.createElement('div');
    loader.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: #0a0a0a;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                transition: opacity 0.5s ease;
            `;

    const loaderText = document.createElement('div');
    loaderText.textContent = 'Loading...';
    loaderText.style.cssText = `
                color: #ffd700;
                font-size: 2rem;
                font-weight: 600;
                animation: pulse 1s infinite;
            `;

    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
                @keyframes pulse {
                    0%, 100% { opacity: 0.4; }
                    50% { opacity: 1; }
                }
            `;
    document.head.appendChild(pulseStyle);

    loader.appendChild(loaderText);
    document.body.appendChild(loader);

    setTimeout(() => {
        loader.style.opacity = '0';
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 500);
    }, 1500);
});
