// ===== WIBE WITH V - Enhanced JavaScript =====

// Global variables
let currentTheme = 'light';
let isMenuOpen = false;
let scrollPosition = 0;

// DOM Elements
const preloader = document.getElementById('preloader');
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link');
const counters = document.querySelectorAll('.counter');

// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.classList.add('hidden');
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }, 2000);
});

// ===== THEME TOGGLE =====
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  // Update theme toggle icon
  const icon = themeToggle.querySelector('i');
  if (currentTheme === 'dark') {
    icon.className = 'fas fa-sun';
    document.body.classList.add('dark-mode');
  } else {
    icon.className = 'fas fa-moon';
    document.body.classList.remove('dark-mode');
  }
  
  // Save theme preference
  localStorage.setItem('theme', currentTheme);
  
  // Add theme change animation
  document.body.style.transition = 'all 0.5s ease';
  setTimeout(() => {
    document.body.style.transition = '';
  }, 500);
}

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  currentTheme = savedTheme;
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.querySelector('i').className = 'fas fa-sun';
  }
}

// ===== MOBILE MENU =====
function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  
  if (isMenuOpen) {
    // Open menu
    document.body.style.overflow = 'hidden';
    menuToggle.classList.add('active');
    
    // Create mobile menu overlay
    createMobileMenu();
  } else {
    // Close menu
    document.body.style.overflow = '';
    menuToggle.classList.remove('active');
    closeMobileMenu();
  }
}

function createMobileMenu() {
  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu-overlay';
  mobileMenu.innerHTML = `
    <div class="mobile-menu">
      <div class="mobile-menu-header">
        <h3>WIBE WITH V</h3>
        <button class="close-menu" onclick="toggleMenu()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="mobile-menu-links">
        <a href="#home" onclick="toggleMenu()">
          <i class="fas fa-home"></i>
          <span>Home</span>
        </a>
        <a href="#latest-shorts" onclick="toggleMenu()">
          <i class="fas fa-video"></i>
          <span>Latest Shorts</span>
        </a>
        <a href="#recent-vlog" onclick="toggleMenu()">
          <i class="fas fa-camera"></i>
          <span>Vlogs</span>
        </a>
        <a href="#best-shorts" onclick="toggleMenu()">
          <i class="fas fa-star"></i>
          <span>Best Shorts</span>
        </a>
        <a href="#achievements" onclick="toggleMenu()">
          <i class="fas fa-trophy"></i>
          <span>Achievements</span>
        </a>
        <a href="#testimonials" onclick="toggleMenu()">
          <i class="fas fa-comments"></i>
          <span>Reviews</span>
        </a>
        <a href="#contact" onclick="toggleMenu()">
          <i class="fas fa-envelope"></i>
          <span>Contact</span>
        </a>
      </div>
    </div>
  `;
  
  document.body.appendChild(mobileMenu);
  
  // Add mobile menu styles
  const style = document.createElement('style');
  style.textContent = `
    .mobile-menu-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(10px);
      z-index: 9998;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.3s ease;
    }
    
    .mobile-menu {
      background: var(--bg-card);
      border-radius: var(--border-radius-lg);
      padding: 0;
      width: 90%;
      max-width: 400px;
      max-height: 80vh;
      overflow-y: auto;
      box-shadow: var(--shadow-xl);
      animation: slideInUp 0.3s ease;
    }
    
    .mobile-menu-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 1px solid var(--border-color);
    }
    
    .mobile-menu-header h3 {
      color: var(--primary-color);
      font-size: 1.25rem;
      font-weight: 700;
    }
    
    .close-menu {
      background: none;
      border: none;
      font-size: 1.5rem;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 8px;
      border-radius: 50%;
      transition: var(--transition);
    }
    
    .close-menu:hover {
      background: var(--bg-secondary);
      color: var(--primary-color);
    }
    
    .mobile-menu-links {
      padding: 24px;
    }
    
    .mobile-menu-links a {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px;
      text-decoration: none;
      color: var(--text-primary);
      border-radius: var(--border-radius-sm);
      transition: var(--transition);
      margin-bottom: 8px;
    }
    
    .mobile-menu-links a:hover {
      background: var(--bg-secondary);
      color: var(--primary-color);
      transform: translateX(8px);
    }
    
    .mobile-menu-links a i {
      width: 24px;
      text-align: center;
      color: var(--primary-color);
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes slideInUp {
      from { transform: translateY(50px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `;
  
  document.head.appendChild(style);
}

function closeMobileMenu() {
  const mobileMenu = document.querySelector('.mobile-menu-overlay');
  if (mobileMenu) {
    mobileMenu.remove();
  }
}

// ===== SMOOTH SCROLLING =====
function smoothScrollTo(targetId) {
  const target = document.querySelector(targetId);
  if (target) {
    const offsetTop = target.offsetTop - 100;
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });
  }
}

// ===== NAVIGATION ACTIVE STATE =====
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ===== SCROLL EFFECTS =====
function handleScroll() {
  scrollPosition = window.scrollY;
  
  // Update active navigation
  updateActiveNavLink();
  
  // Show/hide back to top button
  if (scrollPosition > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
  
  // Parallax effect for hero section
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    heroSection.style.transform = `translateY(${rate}px)`;
  }
  
  // Animate elements on scroll
  animateOnScroll();
}

// ===== SCROLL ANIMATIONS =====
function animateOnScroll() {
  const elements = document.querySelectorAll('.video-card, .achievement-card, .testimonial-card, .contact-card');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('animate-in');
    }
  });
}

// ===== COUNTER ANIMATIONS =====
function animateCounters() {
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };
    
    updateCounter();
  });
}

// ===== INTERSECTION OBSERVER FOR COUNTERS =====
function setupCounterObserver() {
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const achievementsSection = document.querySelector('#achievements');
  if (achievementsSection) {
    observer.observe(achievementsSection);
  }
}

// ===== TESTIMONIALS AUTO-SCROLL =====
function setupTestimonialsScroll() {
  const testimonialsTrack = document.querySelector('.testimonials-track');
  if (!testimonialsTrack) return;
  
  // Clone testimonials for seamless loop
  const testimonials = testimonialsTrack.querySelectorAll('.testimonial-card');
  testimonials.forEach(card => {
    const clone = card.cloneNode(true);
    testimonialsTrack.appendChild(clone);
  });
  
  // Pause on hover
  testimonialsTrack.addEventListener('mouseenter', () => {
    testimonialsTrack.style.animationPlayState = 'paused';
  });
  
  testimonialsTrack.addEventListener('mouseleave', () => {
    testimonialsTrack.style.animationPlayState = 'running';
  });
}

// ===== VIDEO CARD INTERACTIONS =====
function setupVideoInteractions() {
  const videoCards = document.querySelectorAll('.video-card');
  
  videoCards.forEach(card => {
    const iframe = card.querySelector('iframe');
    const overlay = card.querySelector('.video-overlay');
    const playButton = card.querySelector('.play-button');
    
    if (overlay && playButton) {
      playButton.addEventListener('click', () => {
        // Add loading state
        playButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        // Simulate video loading
        setTimeout(() => {
          overlay.style.opacity = '0';
          playButton.innerHTML = '<i class="fas fa-play"></i>';
        }, 1000);
      });
    }
  });
}

// ===== ACHIEVEMENT PROGRESS BARS =====
function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress-bar');
  
  progressBars.forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0%';
    
    setTimeout(() => {
      bar.style.width = width;
    }, 500);
  });
}

// ===== BACK TO TOP =====
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ===== KEYBOARD NAVIGATION =====
function handleKeyboardNavigation(e) {
  // Escape key closes mobile menu
  if (e.key === 'Escape' && isMenuOpen) {
    toggleMenu();
  }
  
  // Arrow keys for navigation
  if (e.key === 'ArrowUp' && scrollPosition > 0) {
    e.preventDefault();
    window.scrollBy(0, -100);
  }
  
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    window.scrollBy(0, 100);
  }
}

// ===== PERFORMANCE OPTIMIZATION =====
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

// ===== LAZY LOADING =====
function setupLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
});
  
  images.forEach(img => imageObserver.observe(img));
}

// ===== ANALYTICS & TRACKING =====
function trackUserInteraction(action, label) {
  // Google Analytics 4 event tracking
  if (typeof gtag !== 'undefined') {
    gtag('event', action, {
      event_category: 'user_interaction',
      event_label: label
    });
  }
  
  // Custom analytics
  console.log(`User interaction: ${action} - ${label}`);
}

// ===== ERROR HANDLING =====
function handleErrors() {
  window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    trackUserInteraction('error', e.message);
  });
  
  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    trackUserInteraction('error', 'promise_rejection');
  });
}

// ===== INITIALIZATION =====
function init() {
  // Initialize theme
  initTheme();
  
  // Setup event listeners
  themeToggle.addEventListener('click', toggleTheme);
  menuToggle.addEventListener('click', toggleMenu);
  backToTop.addEventListener('click', scrollToTop);
  
  // Smooth scroll for navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      smoothScrollTo(targetId);
      trackUserInteraction('navigation', targetId);
    });
  });
  
  // Scroll event with debouncing
  window.addEventListener('scroll', debounce(handleScroll, 16));
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyboardNavigation);
  
  // Setup observers and animations
  setupCounterObserver();
  setupTestimonialsScroll();
  setupVideoInteractions();
  setupLazyLoading();
  
  // Error handling
  handleErrors();
  
  // Initial scroll position
  handleScroll();
  
  // Add CSS animations
  addCSSAnimations();
  
  // Add form animations
  addFormAnimations();
  
  // Initialize hero counters immediately
  initializeHeroCounters();
  
  // Setup collaboration form
  setupCollaborationForm();
  
  console.log('WIBE WITH V - Enhanced JavaScript loaded successfully!');
}

// ===== INITIALIZE HERO COUNTERS =====
function initializeHeroCounters() {
  const heroCounters = document.querySelectorAll('.hero-stats .stat-number');
  
  heroCounters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        setTimeout(updateCounter, 16);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };
    
    // Start animation after a short delay
    setTimeout(updateCounter, 500);
  });
}

// ===== CSS ANIMATIONS =====
function addCSSAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .video-card,
    .achievement-card,
    .testimonial-card,
    .contact-card {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .video-card.animate-in,
    .achievement-card.animate-in,
    .testimonial-card.animate-in,
    .contact-card.animate-in {
      opacity: 1;
      transform: translateY(0);
    }
    
    .nav-link {
      position: relative;
      overflow: hidden;
    }
    
    .nav-link::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: -100%;
      width: 100%;
      height: 2px;
      background: var(--gradient-primary);
      transition: left 0.3s ease;
    }
    
    .nav-link:hover::before,
    .nav-link.active::before {
      left: 0;
    }
    
    .floating-nav {
      transition: all 0.3s ease;
    }
    
    .floating-nav.scrolled {
      transform: translateX(-50%) scale(0.95);
      backdrop-filter: blur(30px);
    }
    
    .hero-stats .stat-item {
      animation: fadeInUp 0.8s ease both;
    }
    
    .hero-stats .stat-item:nth-child(1) { animation-delay: 0.2s; }
    .hero-stats .stat-item:nth-child(2) { animation-delay: 0.4s; }
    .hero-stats .stat-item:nth-child(3) { animation-delay: 0.6s; }
    
    .section-badge {
      animation: slideInDown 0.6s ease both;
    }
    
    .section-title {
      animation: fadeInUp 0.8s ease both;
      animation-delay: 0.2s;
    }
    
    .section-subtitle {
      animation: fadeInUp 0.8s ease both;
      animation-delay: 0.4s;
    }
    
    @keyframes slideInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .lazy {
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .lazy.loaded {
      opacity: 1;
    }
  `;
  
  document.head.appendChild(style);
}

// ===== UTILITY FUNCTIONS =====
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

function getRandomColor() {
  const colors = ['#ff2272', '#6366f1', '#f59e0b', '#10b981', '#8b5cf6'];
  return colors[Math.floor(Math.random() * colors.length)];
}

// ===== PERFORMANCE MONITORING =====
function monitorPerformance() {
  if ('performance' in window) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0];
        const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
        
        console.log(`Page load time: ${loadTime}ms`);
        
        if (loadTime > 3000) {
          console.warn('Page load time is slow. Consider optimizing images and scripts.');
        }
      }, 0);
    });
  }
}

// ===== SERVICE WORKER REGISTRATION =====
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('Service Worker registered successfully:', registration);
        })
        .catch(error => {
          console.log('Service Worker registration failed:', error);
        });
    });
  }
}

// ===== PWA INSTALL PROMPT =====
function setupPWAInstall() {
  let deferredPrompt;
  
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show install button or prompt
    showInstallPrompt();
  });
  
  function showInstallPrompt() {
    // Create install button
    const installButton = document.createElement('button');
    installButton.className = 'pwa-install-btn';
    installButton.innerHTML = '<i class="fas fa-download"></i> Install App';
    installButton.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 30px;
      background: var(--gradient-primary);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: var(--border-radius);
      cursor: pointer;
      box-shadow: var(--shadow-lg);
      z-index: 1000;
      font-weight: 600;
      transition: var(--transition);
    `;
    
    installButton.addEventListener('click', () => {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        deferredPrompt = null;
        installButton.remove();
      });
    });
    
    document.body.appendChild(installButton);
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
      if (installButton.parentNode) {
        installButton.remove();
      }
    }, 10000);
  }
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
  init();
  monitorPerformance();
  registerServiceWorker();
  setupPWAInstall();
});

// ===== EXPORT FOR GLOBAL USE =====
window.WibeWithV = {
  toggleTheme,
  toggleMenu,
  smoothScrollTo,
  formatNumber,
  trackUserInteraction
};

// ===== YOUTUBE VIDEO FUNCTIONS =====
function openYouTubeVideo(videoId) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  window.open(url, '_blank');
  trackUserInteraction('video_click', videoId);
}

function openYouTubeShort(videoId) {
  const url = `https://youtube.com/shorts/${videoId}`;
  window.open(url, '_blank');
  trackUserInteraction('short_click', videoId);
}

// ===== COLLABORATION FORM HANDLING =====
function setupCollaborationForm() {
  const form = document.getElementById('collaborationForm');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (validateForm(data)) {
      // Show success message
      showFormSuccess();
      
      // Send email (you can integrate with your email service)
      sendCollaborationEmail(data);
      
      // Reset form
      form.reset();
    }
  });
}

function validateForm(data) {
  const requiredFields = ['name', 'contact', 'email', 'place', 'interest', 'message'];
  
  for (let field of requiredFields) {
    if (!data[field] || data[field].trim() === '') {
      showFormError(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
      return false;
    }
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    showFormError('Please enter a valid email address');
    return false;
  }
  
  // Validate phone number
  const phoneRegex = /^[0-9+\-\s()]{10,}$/;
  if (!phoneRegex.test(data.contact)) {
    showFormError('Please enter a valid contact number');
    return false;
  }
  
  return true;
}

function showFormSuccess() {
  const successMessage = document.createElement('div');
  successMessage.className = 'form-success';
  successMessage.innerHTML = `
    <div class="success-content">
      <i class="fas fa-check-circle"></i>
      <h4>Application Submitted Successfully!</h4>
      <p>Thank you for your interest in working with us. We'll get back to you as soon as possible!</p>
    </div>
  `;
  
  // Add styles
  successMessage.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: var(--bg-card);
    padding: 40px;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow-xl);
    z-index: 10000;
    text-align: center;
    max-width: 400px;
    border: 2px solid var(--success-color);
  `;
  
  document.body.appendChild(successMessage);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    successMessage.remove();
  }, 5000);
}

function showFormError(message) {
  const errorMessage = document.createElement('div');
  errorMessage.className = 'form-error';
  errorMessage.innerHTML = `
    <div class="error-content">
      <i class="fas fa-exclamation-circle"></i>
      <p>${message}</p>
    </div>
  `;
  
  // Add styles
  errorMessage.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--error-color);
    color: white;
    padding: 16px 24px;
    border-radius: var(--border-radius-sm);
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    max-width: 300px;
    animation: slideInRight 0.3s ease;
  `;
  
  document.body.appendChild(errorMessage);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    errorMessage.remove();
  }, 4000);
}

function sendCollaborationEmail(data) {
  // You can integrate this with your email service (Gmail, SendGrid, etc.)
  const subject = 'New Collaboration Application - WIBE WITH V';
  const body = `
New collaboration application received:

Name: ${data.name}
Contact: ${data.contact}
Email: ${data.email}
Place: ${data.place}
Area of Interest: ${data.interest}
Previous Experience: ${data.experience || 'Not specified'}
Social Media: ${data.social || 'Not specified'}

Message:
${data.message}

---
This application was submitted through the WIBE WITH V website.
  `;
  
  // For now, we'll just log it (you can replace this with actual email sending)
  console.log('Collaboration Application:', data);
  
  // You can also open the user's email client
  const mailtoLink = `mailto:wibewithv@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  // window.open(mailtoLink); // Uncomment if you want to open email client
}

// Add CSS animations for form messages
function addFormAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    .form-success i,
    .form-error i {
      font-size: 3rem;
      margin-bottom: 16px;
    }
    
    .form-success i {
      color: var(--success-color);
    }
    
    .form-error i {
      color: white;
    }
    
    .form-success h4 {
      color: var(--success-color);
      margin-bottom: 12px;
    }
    
    .form-success p {
      color: var(--text-secondary);
      line-height: 1.6;
    }
  `;
  
  document.head.appendChild(style);
}
