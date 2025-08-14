// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const contactForm = document.querySelector('.contact-form');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 136, 0.2)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Contact Form Handling
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Validate form
    if (!name || !email || !message) {
        showNotification('Por favor, preencha todos os campos!', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    contactForm.reset();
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
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #00ff88, #00d4ff)' : 
                     type === 'error' ? 'linear-gradient(45deg, #ff6b6b, #ff8e53)' : 
                     'linear-gradient(45deg, #4facfe, #00f2fe)'};
        color: ${type === 'success' || type === 'error' ? '#fff' : '#000'};
        padding: 1rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto close after 5 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe all cards for animations
const cards = document.querySelectorAll('.tour-card, .wonder-card, .service-card, .clothing-card, .timeline-item, .advertiser-card');
cards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Tour Card Interactions
const tourCards = document.querySelectorAll('.tour-card');
tourCards.forEach(card => {
    card.addEventListener('click', () => {
        const tourType = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        showTourModal(tourType, price);
    });
});

// Tour Modal
function showTourModal(tourType, price) {
    const modal = document.createElement('div');
    modal.className = 'tour-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${tourType}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <p><strong>Preço:</strong> ${price}</p>
                    <p>Deseja reservar este tour? Entre em contato conosco!</p>
                    <div class="modal-actions">
                        <button class="btn btn-primary" onclick="scrollToContact()">Reservar Agora</button>
                        <button class="btn btn-secondary modal-close-btn">Fechar</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    // Add modal styles to head
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .modal-overlay {
            background: rgba(0, 0, 0, 0.8);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .modal-content {
            background: linear-gradient(45deg, #1a1a2e, #16213e);
            border-radius: 20px;
            max-width: 500px;
            width: 100%;
            border: 1px solid #00ff88;
            box-shadow: 0 20px 40px rgba(0, 255, 136, 0.3);
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .modal-header h3 {
            color: #00ff88;
            font-family: 'Orbitron', monospace;
            margin: 0;
        }
        .modal-close {
            background: none;
            border: none;
            color: #fff;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .modal-body {
            padding: 1.5rem;
            color: #fff;
        }
        .modal-actions {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
        }
        .modal-actions .btn {
            flex: 1;
        }
    `;
    document.head.appendChild(modalStyles);
    
    document.body.appendChild(modal);
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Close functionality
    const closeButtons = modal.querySelectorAll('.modal-close, .modal-close-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(modal, modalStyles);
        });
    });
    
    // Close on overlay click
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeModal(modal, modalStyles);
        }
    });
}

function closeModal(modal, styles) {
    modal.style.opacity = '0';
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
        if (styles.parentNode) {
            styles.parentNode.removeChild(styles);
        }
    }, 300);
}

function scrollToContact() {
    const contactSection = document.querySelector('#contact');
    const offsetTop = contactSection.offsetTop - 80;
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
    
    // Close any open modals
    const modals = document.querySelectorAll('.tour-modal');
    modals.forEach(modal => {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    });
}

// Wonder Cards Hover Effects
const wonderCards = document.querySelectorAll('.wonder-card');
wonderCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const planetEarth = document.querySelector('.planet-earth');
    
    if (heroContent && planetEarth) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        planetEarth.style.transform = `translateY(${scrolled * 0.3}px) rotate(${scrolled * 0.1}deg)`;
    }
});

// Dynamic Stats Counter (if we add stats later)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        }
    }, 16);
}

// Random floating particles animation
function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 50; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: rgba(0, 255, 136, 0.6);
        border-radius: 50%;
        animation: float ${Math.random() * 20 + 10}s linear infinite;
        left: ${Math.random() * 100}%;
        top: 100%;
        box-shadow: 0 0 6px rgba(0, 255, 136, 0.8);
    `;
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 30000);
}

// Add floating animation keyframes
const floatingAnimation = document.createElement('style');
floatingAnimation.textContent = `
    @keyframes float {
        0% {
            transform: translateY(100vh) translateX(0px);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatingAnimation);

// Initialize particles on load
window.addEventListener('load', () => {
    createFloatingParticles();
    
    // Recreate particles periodically
    setInterval(() => {
        const container = document.querySelector('.floating-particles');
        if (container && container.children.length < 30) {
            for (let i = 0; i < 5; i++) {
                createParticle(container);
            }
        }
    }, 2000);
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="planet-loader"></div>
            <p>Preparando sua viagem para a Terra...</p>
        </div>
    `;
    
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, #0c0c0c, #1a1a2e);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    const preloaderStyles = document.createElement('style');
    preloaderStyles.textContent = `
        .preloader-content {
            text-align: center;
            color: #fff;
        }
        .planet-loader {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(45deg, #4facfe, #00f2fe);
            margin: 0 auto 20px;
            animation: planetSpin 2s linear infinite;
            box-shadow: 0 0 30px rgba(79, 172, 254, 0.5);
        }
        @keyframes planetSpin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .preloader-content p {
            font-family: 'Orbitron', monospace;
            font-size: 1.2rem;
            color: #00ff88;
        }
    `;
    document.head.appendChild(preloaderStyles);
    
    // Hide preloader after a short delay
    setTimeout(() => {
        if (preloader.parentNode) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.parentNode.removeChild(preloader);
                preloaderStyles.parentNode.removeChild(preloaderStyles);
            }, 500);
        }
    }, 1500);
});

// Easter Egg: Konami Code
let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let userInput = [];

document.addEventListener('keydown', (e) => {
    userInput.push(e.keyCode);
    
    if (userInput.length > konamiCode.length) {
        userInput.shift();
    }
    
    if (userInput.length === konamiCode.length) {
        if (userInput.every((key, index) => key === konamiCode[index])) {
            activateEasterEgg();
            userInput = [];
        }
    }
});

function activateEasterEgg() {
    showNotification('🚀 Código Marciano Ativado! Desconto especial de 30% desbloqueado!', 'success');
    
    // Add special effects
    document.body.style.animation = 'rainbow 2s ease infinite';
    
    const rainbowStyles = document.createElement('style');
    rainbowStyles.textContent = `
        @keyframes rainbow {
            0%, 100% { filter: hue-rotate(0deg); }
            25% { filter: hue-rotate(90deg); }
            50% { filter: hue-rotate(180deg); }
            75% { filter: hue-rotate(270deg); }
        }
    `;
    document.head.appendChild(rainbowStyles);
    
    setTimeout(() => {
        document.body.style.animation = '';
        if (rainbowStyles.parentNode) {
            rainbowStyles.parentNode.removeChild(rainbowStyles);
        }
    }, 4000);
}

// Add custom cursor effect
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'custom-cursor';
        newCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: rgba(0, 255, 136, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
            mix-blend-mode: screen;
        `;
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.custom-cursor');
    cursorElement.style.left = e.clientX - 10 + 'px';
    cursorElement.style.top = e.clientY - 10 + 'px';
});

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Terra Explorer initialized successfully!');
    console.log('🎮 Try the Konami Code for a surprise!');
});
