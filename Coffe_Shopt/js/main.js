/* ============================================
   EL SULTAN COFFEE - MAIN JAVASCRIPT
   ============================================ */

(function() {
  'use strict';

  // ==========================================
  // 1. SLIDER FUNCTIONALITY
  // ==========================================
  
  function initSlider() {
    const track = document.getElementById('sliderTrack');
    const slides = track ? track.children : [];
    const total = slides.length;
    let current = 0;
    let interval = null;
    const dotsContainer = document.getElementById('sliderDots');

    function updateSlider(index) {
      if (!track) return;
      const width = slides[0]?.clientWidth || 0;
      track.style.transform = `translateX(-${index * width}px)`;
      if (dotsContainer) {
        Array.from(dotsContainer.children).forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
        });
      }
    }

    function next() {
      current = (current + 1) % total;
      updateSlider(current);
    }

    function prev() {
      current = (current - 1 + total) % total;
      updateSlider(current);
    }

    function startAuto() {
      if (interval) clearInterval(interval);
      interval = setInterval(next, 5000);
    }

    function resetAuto() {
      if (interval) {
        clearInterval(interval);
        startAuto();
      }
    }

    // Create dots
    if (dotsContainer && total > 0) {
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `شريحة ${i + 1}`);
        dot.addEventListener('click', function() {
          current = i;
          updateSlider(current);
          resetAuto();
        });
        dotsContainer.appendChild(dot);
      }
    }

    // Event listeners
    document.getElementById('nextSlide')?.addEventListener('click', function() {
      next();
      resetAuto();
    });

    document.getElementById('prevSlide')?.addEventListener('click', function() {
      prev();
      resetAuto();
    });

    // Initialize
    if (track && total > 0) {
      updateSlider(0);
      startAuto();
      let resizeTimer;
      window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => updateSlider(current), 100);
      });
    }
  }

  // ==========================================
  // 2. MOBILE MENU
  // ==========================================

  function initMobileMenu() {
    const toggleBtn = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileMenu.classList.toggle('hidden');
        toggleBtn.setAttribute(
          'aria-expanded',
          mobileMenu.classList.contains('hidden') ? 'false' : 'true'
        );
      });

      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          toggleBtn.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', function(e) {
        if (!mobileMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
          mobileMenu.classList.add('hidden');
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  // ==========================================
  // 3. SMOOTH SCROLL
  // ==========================================

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // ==========================================
  // 4. INITIALIZE ALL
  // ==========================================

  document.addEventListener('DOMContentLoaded', function() {
    initSlider();
    initMobileMenu();
    initSmoothScroll();
    console.log('☕ مطحن بن السلطان – قهوة من السويس، فروع الغريب والسلام');
  });

})();
// ===== HEADER SCROLL EFFECT =====
function initHeaderScroll() {
  const header = document.getElementById('mainHeader');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    if (currentScroll > 50) {
      header.classList.add('shadow-2xl');
      header.style.backgroundColor = 'rgba(26, 16, 12, 0.98)';
    } else {
      header.classList.remove('shadow-2xl');
      header.style.backgroundColor = 'transparent';
    }
    
    lastScroll = currentScroll;
  });
}

// Call this in your DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  // ... other functions ...
  initHeaderScroll();
});
/* ============================================
   HERO SLIDER - PREMIUM WITH PERFORMANCE
   ============================================ */

function initHeroSlider() {
  const track = document.getElementById('sliderTrack');
  const slides = track ? track.querySelectorAll('.slider-slide') : [];
  const total = slides.length;
  let current = 0;
  let interval = null;
  let isTransitioning = false;
  const dotsContainer = document.getElementById('sliderDots');
  const progressBar = document.getElementById('sliderProgressBar');

  // Preload only first image, lazy load others
  function preloadImages() {
    slides.forEach((slide, index) => {
      if (index === 0) return; // First image already loaded
      const img = slide.querySelector('img');
      if (img) {
        const src = img.getAttribute('src');
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      }
    });
  }

  function updateSlider(index, instant = false) {
    if (isTransitioning && !instant) return;
    if (index === current && !instant) return;
    
    isTransitioning = true;
    const width = slides[0]?.clientWidth || 0;
    
    if (instant) {
      track.style.transition = 'none';
      track.style.transform = `translateX(-${index * width}px)`;
      // Force reflow
      void track.offsetHeight;
      track.style.transition = '';
    } else {
      track.style.transform = `translateX(-${index * width}px)`;
    }

    // Update dots
    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-selected', i === index);
      });
    }

    // Update active slide for SEO
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', i !== index);
      const img = slide.querySelector('img');
      if (img) {
        if (i === index) {
          img.setAttribute('fetchpriority', 'high');
          img.setAttribute('loading', 'eager');
        } else {
          img.removeAttribute('fetchpriority');
          img.setAttribute('loading', 'lazy');
        }
      }
    });

    current = index;
    
    setTimeout(() => {
      isTransitioning = false;
    }, 800);
  }

  function nextSlide() {
    if (isTransitioning) return;
    const next = (current + 1) % total;
    updateSlider(next);
    resetProgress();
  }

  function prevSlide() {
    if (isTransitioning) return;
    const prev = (current - 1 + total) % total;
    updateSlider(prev);
    resetProgress();
  }

  function startAutoPlay() {
    if (interval) clearInterval(interval);
    interval = setInterval(nextSlide, 5000);
    startProgress();
  }

  function stopAutoPlay() {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // Progress bar
  function startProgress() {
    if (progressBar) {
      progressBar.style.width = '0%';
      progressBar.style.transition = 'width 5s linear';
      // Trigger reflow
      void progressBar.offsetHeight;
      progressBar.style.width = '100%';
    }
  }

  function resetProgress() {
    if (progressBar) {
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      void progressBar.offsetHeight;
      progressBar.style.transition = 'width 5s linear';
      setTimeout(() => {
        progressBar.style.width = '100%';
      }, 50);
    }
  }

  // Build dots
  if (dotsContainer && total > 0) {
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `شريحة ${i + 1} من ${total}`);
      dot.setAttribute('aria-selected', i === 0);
      dot.dataset.index = i;
      
      dot.addEventListener('click', function() {
        const index = parseInt(this.dataset.index);
        if (index !== current && !isTransitioning) {
          updateSlider(index);
          resetAutoPlay();
        }
      });

      // Keyboard support
      dot.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });

      dotsContainer.appendChild(dot);
    }
  }

  // Event listeners with debouncing
  const nextBtn = document.getElementById('nextSlide');
  const prevBtn = document.getElementById('prevSlide');

  nextBtn?.addEventListener('click', function() {
    if (!isTransitioning) {
      nextSlide();
      resetAutoPlay();
    }
  });

  prevBtn?.addEventListener('click', function() {
    if (!isTransitioning) {
      prevSlide();
      resetAutoPlay();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextBtn?.click();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevBtn?.click();
    }
  });

  // Touch support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  const sliderContainer = document.querySelector('.slider-container');
  sliderContainer?.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderContainer?.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) { // Minimum swipe distance
      if (diff > 0) {
        nextBtn?.click();
      } else {
        prevBtn?.click();
      }
    }
  }, { passive: true });

  // Pause on hover (desktop only)
  const heroSection = document.getElementById('heroSection');
  heroSection?.addEventListener('mouseenter', function() {
    if (window.innerWidth > 768) {
      stopAutoPlay();
      if (progressBar) {
        progressBar.style.transition = 'none';
      }
    }
  });

  heroSection?.addEventListener('mouseleave', function() {
    if (window.innerWidth > 768) {
      startAutoPlay();
    }
  });

  // Initialize
  if (track && total > 0) {
    // Preload images
    preloadImages();
    
    // Set initial position
    updateSlider(0, true);
    
    // Start autoplay after first image loads
    const firstImage = slides[0]?.querySelector('img');
    if (firstImage?.complete) {
      startAutoPlay();
    } else {
      firstImage?.addEventListener('load', startAutoPlay);
      firstImage?.addEventListener('error', startAutoPlay);
    }

    // Handle resize with debouncing
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateSlider(current, true);
      }, 150);
    });

    // Visibility change - pause when tab is hidden
    document.addEventListener('visibilitychange', function() {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });
  }

  // Cleanup function
  return function cleanup() {
    stopAutoPlay();
    if (interval) clearInterval(interval);
  };
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  // ... other initializations ...
  const cleanupSlider = initHeroSlider();
  
  // Store cleanup for potential use
  window.__sliderCleanup = cleanupSlider;
});
/* ============================================
   NAVIGATION ACTIVE STATES
   ============================================ */

function initNavigationActiveStates() {
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = ['about', 'products', 'gallery', 'testimonials', 'contact'];

  // Function to update active states
  function updateActiveStates(activeSection) {
    // Desktop nav
    navLinks.forEach(link => {
      const section = link.dataset.section;
      const indicator = link.querySelector('.active-indicator');
      if (section === activeSection) {
        link.classList.add('active-nav');
        link.style.color = '#ffffff';
        if (indicator) {
          indicator.style.opacity = '1';
        }
      } else {
        link.classList.remove('active-nav');
        link.style.color = '';
        if (indicator) {
          indicator.style.opacity = '0';
        }
      }
    });

    // Mobile nav
    mobileNavLinks.forEach(link => {
      const section = link.dataset.section;
      const checkMark = link.querySelector('.active-check');
      if (section === activeSection) {
        link.classList.add('active-mobile');
        link.style.color = '#ffffff';
        if (checkMark) {
          checkMark.style.opacity = '1';
        }
      } else {
        link.classList.remove('active-mobile');
        link.style.color = '';
        if (checkMark) {
          checkMark.style.opacity = '0';
        }
      }
    });
  }

  // Function to get current section based on scroll position
  function getCurrentSection() {
    let currentSection = 'about';
    let minDistance = Infinity;

    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top);
        if (distance < minDistance) {
          minDistance = distance;
          currentSection = sectionId;
        }
      }
    });

    return currentSection;
  }

  // Update active state on scroll with throttling
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        const currentSection = getCurrentSection();
        updateActiveStates(currentSection);
        ticking = false;
      });
      ticking = true;
    }
  });

  // Update active state on link click
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const section = this.dataset.section;
      updateActiveStates(section);
    });
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const section = this.dataset.section;
      updateActiveStates(section);
      // Close mobile menu
      const mobileMenu = document.getElementById('mobileMenu');
      if (mobileMenu) {
        mobileMenu.classList.add('hidden');
      }
    });
  });

  // Set initial active state
  setTimeout(() => {
    const initialSection = getCurrentSection();
    updateActiveStates(initialSection);
  }, 100);
}

// Call this in your DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  // ... other functions ...
  initNavigationActiveStates();
});