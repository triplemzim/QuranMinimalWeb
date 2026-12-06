document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.nav-toggle');
  const menu = document.getElementById('primary-links');
  if (menuButton && menu) {
    const setMenu = (open) => {
      menuButton.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
    };
    menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
  }


  /* ==========================================================================
     1. MOBILE SCREEN CAROUSEL SIMULATOR (Real Play Store Screenshots)
     ========================================================================== */
  const screenshots = document.querySelectorAll('.sim-screenshot');
  const nextArrow = document.getElementById('sim-next-arrow');
  const prevArrow = document.getElementById('sim-prev-arrow');
  const gestureHint = document.querySelector('.sim-gesture-hint');
  const screenshotContainer = document.querySelector('.sim-screenshot-container');

  const screenshotDots = document.querySelectorAll('.sim-screenshot-indicators .sim-dot');

  let activeIndex = 0;
  const totalScreens = screenshots.length;

  // Function to show a specific screenshot index
  function showScreen(index) {
    if (index < 0 || index >= totalScreens) return;
    
    // Hide gesture hint once the user interacts
    if (gestureHint) {
      gestureHint.style.display = 'none';
    }

    screenshots.forEach((ss, idx) => {
      if (ss) {
        if (idx === index) {
          ss.classList.add('active');
        } else {
          ss.classList.remove('active');
        }
      }
    });

    // Update indicator dots active class
    screenshotDots.forEach((dot, idx) => {
      if (dot) {
        if (idx === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      }
    });

    activeIndex = index;
    
    // Disable navigation buttons if at bounds
    if (prevArrow) {
      prevArrow.style.opacity = activeIndex === 0 ? '0.3' : '1';
      prevArrow.style.pointerEvents = activeIndex === 0 ? 'none' : 'auto';
    }
    
    if (nextArrow) {
      nextArrow.style.opacity = activeIndex === totalScreens - 1 ? '0.3' : '1';
      nextArrow.style.pointerEvents = activeIndex === totalScreens - 1 ? 'none' : 'auto';
    }
  }

  // Navigate forward
  function navigateNext() {
    if (activeIndex < totalScreens - 1) {
      showScreen(activeIndex + 1);
    }
  }

  // Navigate backward
  function navigatePrev() {
    if (activeIndex > 0) {
      showScreen(activeIndex - 1);
    }
  }

  // Set up click handlers for arrows
  if (nextArrow && prevArrow) {
    nextArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      navigateNext();
    });
    prevArrow.addEventListener('click', (e) => {
      e.stopPropagation();
      navigatePrev();
    });
  }

  // Touch Swipe Gesture Support (Horizontal left/right panning logic)
  let touchStartX = 0;
  let touchEndX = 0;
  const minSwipeDistance = 40; // minimum pixels to count as a swipe

  if (screenshotContainer) {
    screenshotContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    screenshotContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipeGesture();
    }, { passive: true });
  }

  function handleSwipeGesture() {
    const swipeDistanceX = touchEndX - touchStartX;
    if (Math.abs(swipeDistanceX) > minSwipeDistance) {
      if (swipeDistanceX < 0) {
        // Swiped LEFT -> Go to next screenshot
        navigateNext();
      } else {
        // Swiped RIGHT -> Go to previous screenshot
        navigatePrev();
      }
    }
  }

  // Keyboard navigation support when focused in active area
  document.addEventListener('keydown', (e) => {
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;
    
    const rect = heroSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
    
    if (isVisible) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigatePrev();
      }
    }
  });

  // Set up click handlers for indicator dots
  screenshotDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showScreen(idx);
    });
  });

  // Initialize first screenshot (active Home)
  showScreen(0);


  /* ==========================================================================
     2. HABIT TRACKER SIMULATOR WIDGET (Streak & Slider Interactivity)
     ========================================================================== */
  const slider = document.getElementById('widget-ayahs-slider');
  const sliderValLabel = document.getElementById('widget-slider-val');
  const readCountText = document.getElementById('widget-read-count');
  const goalBanner = document.getElementById('widget-goal-banner');
  const streakNumLabel = document.getElementById('widget-streak-num');
  const streakIcon = document.getElementById('widget-streak-icon');
  const streakBox = document.getElementById('widget-streak-box');
  const todayBar = document.getElementById('widget-today-bar');

  const BASE_STREAK = 12;
  const DAILY_GOAL = 5;

  if (slider) {
    slider.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      
      // Update labels
      sliderValLabel.textContent = `${val} / 10`;
      if (readCountText) readCountText.textContent = `${val}`;

      // Update Sunday bar height in the progress graph
      const barHeightPercent = val * 10;
      if (todayBar) todayBar.style.blockSize = `${barHeightPercent}%`;

      // Goal status styling logic
      if (val >= DAILY_GOAL) {
        // Goal achieved state
        goalBanner.innerHTML = `🎉 <strong>Daily Goal Achieved!</strong> Keep it up.`;
        goalBanner.style.backgroundColor = 'var(--accent-emerald-glow)';
        goalBanner.style.borderColor = 'var(--accent-emerald)';
        goalBanner.style.color = 'var(--clr-emerald-400)';

        // Highlight streak flame
        streakNumLabel.textContent = `${BASE_STREAK + 1}`;
        streakBox.style.borderColor = 'rgba(245, 158, 11, 0.4)';
        streakBox.style.backgroundColor = 'rgba(245, 158, 11, 0.15)';
        streakIcon.style.transform = 'scale(1.2) rotate(10deg)';
        streakIcon.style.display = 'inline-block';
        streakIcon.style.transition = 'transform 0.2s ease';
        streakBox.style.boxShadow = '0 0 15px rgba(245, 158, 11, 0.2)';
        
        if (todayBar) todayBar.classList.add('completed');
      } else {
        // Goal not met state
        goalBanner.innerHTML = `Goal: Read <span>5 Ayahs</span>. You read: <span id="widget-read-count">${val}</span>`;
        goalBanner.style.backgroundColor = 'hsla(150, 20%, 46%, 0.05)';
        goalBanner.style.borderColor = 'hsla(150, 20%, 46%, 0.15)';
        goalBanner.style.color = 'var(--text-secondary)';

        // Re-get elements inside innerHTML
        const readSpan = document.getElementById('widget-read-count');
        if (readSpan) readSpan.textContent = `${val}`;

        // Reset streak flame
        streakNumLabel.textContent = `${BASE_STREAK}`;
        streakBox.style.borderColor = 'rgba(245, 158, 11, 0.2)';
        streakBox.style.backgroundColor = 'rgba(245, 158, 11, 0.08)';
        streakIcon.style.transform = 'scale(1) rotate(0deg)';
        streakBox.style.boxShadow = 'none';
        
        if (todayBar) todayBar.classList.remove('completed');
      }
    });

    // Fire initial sync
    slider.dispatchEvent(new Event('input'));
  }


  /* ==========================================================================
     3. NAVBAR SCROLL LISTENER
     ========================================================================== */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Header visual scroll effect
    if (scrollY > 30) {
      navbar.style.background = 'rgba(7, 10, 19, 0.85)';
      navbar.style.borderBlockEndColor = 'rgba(255, 255, 255, 0.05)';
    } else {
      navbar.style.background = 'var(--glass-bg)';
      navbar.style.borderBlockEndColor = 'var(--glass-border)';
    }
  }, { passive: true });


  /* ==========================================================================
     4. BOTTOM TAB BAR ACTIVE HIGHLIGHT & SCROLL SPY
     ========================================================================== */
  const tabItems = document.querySelectorAll('.mobile-tab-bar .tab-item');

  // Smooth scroll click handler for Bottom Tab Bar
  tabItems.forEach(tab => {
    tab.addEventListener('click', (e) => {
      const targetId = tab.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        e.preventDefault();
        
        // Optimistic active highlights update
        tabItems.forEach(item => item.classList.remove('active'));
        tab.classList.add('active');

        // Scroll smoothly to target section
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // IntersectionObserver to update tab highlight state as page scrolls
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -45% 0px', // detects intersecting elements in middle viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        if (!id) return;
        
        tabItems.forEach(item => {
          if (item.getAttribute('data-target') === id) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  // Observe all main target sections
  const observedSections = [
    document.getElementById('hero'),
    document.getElementById('why-minimal'),
    document.getElementById('habit-tracker'),
    document.getElementById('features'),
    document.getElementById('download')
  ];

  observedSections.forEach(section => {
    if (section) observer.observe(section);
  });

});
