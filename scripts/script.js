// ===================================
// MODERN PORTFOLIO - KRITARTHA ADHIKARI
// Interactive JavaScript
// ===================================

// Theme Toggle
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Check for saved theme preference or default to dark
  const currentTheme = localStorage.getItem('theme') || 'dark';
  if (currentTheme === 'light') {
    html.setAttribute('data-theme', 'light');
  }

  toggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme');
    if (theme === 'light') {
      html.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });
}

// Typing Animation
function initTypingAnimation() {
  const texts = [
    'Still learning, still becoming.',
    'Building games, creating experiences.',
    'Passionate about code and music.',
  ];

  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500; // Pause before starting next text
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// Animated Counter
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const speed = 200; // Animation speed

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        const increment = target / speed;

        const updateCounter = () => {
          const current = +counter.textContent;

          if (current < target) {
            counter.textContent = Math.ceil(current + increment);
            setTimeout(updateCounter, 1);
          } else {
            counter.textContent = target + '+';
          }
        };

        updateCounter();
        observer.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(counter => observer.observe(counter));
}

// Smooth Scroll with Active Navigation
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Update active nav link on scroll
  function updateActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
      navbar.style.boxShadow = 'none';
    } else {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

// AOS (Animate On Scroll) Implementation
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.forEach(element => observer.observe(element));
}

// Rocket Scroll Indicator (from previous implementation)
const ScrollIndicators = {
  init() {
    this.rail = document.querySelector('.scroll-rail');
    this.indicator = document.getElementById('scrollIndicator');

    if (!this.rail || !this.indicator) return;

    this.setupRocket();
    this.updateScroll();

    window.addEventListener('scroll', () => this.updateScroll(), { passive: true });
    window.addEventListener('resize', () => this.updateScroll());
  },

  setupRocket() {
    this.indicator.innerHTML = `
      <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Rocket body -->
        <path d="M30 5 L35 25 L35 45 L30 50 L25 45 L25 25 Z" fill="currentColor"/>
        <!-- Nose cone -->
        <path d="M30 5 L35 15 L30 10 L25 15 Z" fill="currentColor" opacity="0.8"/>
        <!-- Window -->
        <circle cx="30" cy="25" r="4" fill="var(--color-bg)" stroke="currentColor" stroke-width="1"/>
        <!-- Fins -->
        <path d="M25 35 L20 45 L25 42 Z" fill="currentColor" opacity="0.7"/>
        <path d="M35 35 L40 45 L35 42 Z" fill="currentColor" opacity="0.7"/>
        <!-- Flame -->
        <g class="flame">
          <path d="M27 50 L25 60 L27 70 L30 65 L33 70 L35 60 L33 50 Z"
                fill="#ff6b35" opacity="0.9"/>
          <path d="M28 55 L27 62 L30 60 L33 62 L32 55 Z"
                fill="#ffd93d" opacity="0.8"/>
        </g>
      </svg>
    `;
  },

  updateScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const travel = this.rail.clientHeight - this.indicator.clientHeight;
    const y = (1 - progress) * travel;
    this.indicator.style.setProperty('--scroll-y', `${y}px`);
  }
};

// Parallax Effect for Hero
function initParallax() {
  const hero = document.querySelector('.hero');

  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = hero.querySelectorAll('.hero-content, .hero-visual');

    parallaxElements.forEach((element, index) => {
      const speed = (index + 1) * 0.3;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }, { passive: true });
}

// Add Cursor Trail Effect (Optional)
function initCursorTrail() {
  if (window.innerWidth < 1024) return; // Skip on mobile

  const coords = { x: 0, y: 0 };
  const circles = document.querySelectorAll('.cursor-circle');

  if (circles.length === 0) {
    // Create cursor circles
    for (let i = 0; i < 20; i++) {
      const circle = document.createElement('div');
      circle.className = 'cursor-circle';
      circle.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--color-primary);
        pointer-events: none;
        z-index: 9999;
        opacity: ${1 - i * 0.05};
        transition: transform 0.1s ease;
      `;
      document.body.appendChild(circle);
    }
  }

  const circleElements = document.querySelectorAll('.cursor-circle');

  circleElements.forEach((circle, index) => {
    circle.x = 0;
    circle.y = 0;
  });

  window.addEventListener('mousemove', (e) => {
    coords.x = e.clientX;
    coords.y = e.clientY;
  });

  function animateCircles() {
    let x = coords.x;
    let y = coords.y;

    circleElements.forEach((circle, index) => {
      circle.style.left = x - 5 + 'px';
      circle.style.top = y - 5 + 'px';
      circle.style.transform = `scale(${(circleElements.length - index) / circleElements.length})`;

      circle.x = x;
      circle.y = y;

      const nextCircle = circleElements[index + 1] || circleElements[0];
      x += (nextCircle.x - x) * 0.3;
      y += (nextCircle.y - y) * 0.3;
    });

    requestAnimationFrame(animateCircles);
  }

  animateCircles();
}

// Easter Egg: Konami Code
function initKonamiCode() {
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;

      if (konamiIndex === konamiCode.length) {
        activateEasterEgg();
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  function activateEasterEgg() {
    // Add confetti or special effect
    const originalTitle = document.title;
    document.title = '🎮 Achievement Unlocked! 🎮';

    // Create celebration effect
    const styles = `
      @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
      }
    `;
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);

    document.body.style.animation = 'rainbow 2s linear infinite';

    setTimeout(() => {
      document.body.style.animation = '';
      document.title = originalTitle;
      styleSheet.remove();
    }, 5000);

    alert('🎉 Konami Code activated! You found the secret! 🎉');
  }
}

// Initialize all features
function init() {
  initThemeToggle();
  initTypingAnimation();
  initCounters();
  initSmoothScroll();
  initNavbarScroll();
  initAOS();
  ScrollIndicators.init();
  // initParallax(); // Uncomment for parallax effect
  // initCursorTrail(); // Uncomment for cursor trail
  initKonamiCode();

  // Add loaded class for transitions
  document.body.classList.add('loaded');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Performance optimization: Debounce scroll events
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

// Add smooth reveal on page load
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Log credit in console
console.log(
  '%c🚀 Portfolio by Kritartha Adhikari',
  'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #4fd1c5, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent;'
);
console.log(
  '%cStill learning, still becoming. 💻',
  'font-size: 14px; color: #4fd1c5;'
);

AOS.init({
  duration: 800,
  once: true,
  disable: function () {
    return window.innerWidth < 768; // off on phones, on for tablets and desktop
  }
});