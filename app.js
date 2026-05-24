document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. MOBILE SCREEN CAROUSEL SIMULATOR (Real Play Store Screenshots)
     ========================================================================== */
  const screenshots = document.querySelectorAll('.sim-screenshot');
  const nextArrow = document.getElementById('sim-next-arrow');
  const prevArrow = document.getElementById('sim-prev-arrow');
  const gestureHint = document.querySelector('.sim-gesture-hint');
  const screenshotContainer = document.querySelector('.sim-screenshot-container');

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
      if (idx === index) {
        ss.classList.add('active');
      } else {
        ss.classList.remove('active');
      }
    });



    activeIndex = index;
    
    // Disable navigation buttons if at bounds
    prevArrow.style.opacity = activeIndex === 0 ? '0.3' : '1';
    prevArrow.style.pointerEvents = activeIndex === 0 ? 'none' : 'auto';
    
    nextArrow.style.opacity = activeIndex === totalScreens - 1 ? '0.3' : '1';
    nextArrow.style.pointerEvents = activeIndex === totalScreens - 1 ? 'none' : 'auto';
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
    // Only capture arrows if user is looking at the simulator segment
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
      
      // 1. Update text fields
      sliderValLabel.textContent = `${val} / 10`;
      readCountText.textContent = `${val}`;

      // 2. Scale today's progress bar (height out of 80px max block-size inside the flex wrapper)
      // Visual slider maps from 0 to 10. 10 Ayahs = 100% bar height.
      const barHeightPercent = val * 10;
      todayBar.style.blockSize = `${barHeightPercent}%`;

      // 3. Goal Achievement State Logic
      if (val >= DAILY_GOAL) {
        // Goal achieved!
        goalBanner.innerHTML = `🎉 <strong>Daily Goal Achieved!</strong> Keep it up.`;
        goalBanner.style.backgroundColor = 'rgba(16, 185, 129, 0.12)';
        goalBanner.style.borderColor = 'var(--accent-emerald)';
        goalBanner.style.color = 'var(--clr-emerald-400)';

        // Increment streak counter
        streakNumLabel.textContent = `${BASE_STREAK + 1}`;
        streakBox.style.borderColor = 'rgba(245, 158, 11, 0.4)';
        streakBox.style.backgroundColor = 'rgba(245, 158, 11, 0.15)';
        streakIcon.style.transform = 'scale(1.2) rotate(10deg)';
        streakIcon.style.display = 'inline-block';
        streakIcon.style.transition = 'transform 0.2s ease';
        streakBox.style.boxShadow = '0 0 15px rgba(245, 158, 11, 0.2)';
        
        // Add animated glow to bar
        todayBar.classList.add('completed');
      } else {
        // Goal not met yet
        goalBanner.innerHTML = `Goal: Read <span>5 Ayahs</span>. You read: <span id="widget-read-count">${val}</span>`;
        goalBanner.style.backgroundColor = 'rgba(16, 185, 129, 0.05)';
        goalBanner.style.borderColor = 'rgba(16, 185, 129, 0.15)';
        goalBanner.style.color = 'var(--text-secondary)';

        // Re-get the span that we just wiped with innerHTML
        const readSpan = document.getElementById('widget-read-count');
        if (readSpan) readSpan.textContent = `${val}`;

        // Revert streak counter
        streakNumLabel.textContent = `${BASE_STREAK}`;
        streakBox.style.borderColor = 'rgba(245, 158, 11, 0.2)';
        streakBox.style.backgroundColor = 'rgba(245, 158, 11, 0.08)';
        streakIcon.style.transform = 'scale(1) rotate(0deg)';
        streakBox.style.boxShadow = 'none';
        
        todayBar.classList.remove('completed');
      }
    });

    // Fire event once on page load to sync bar graph height
    slider.dispatchEvent(new Event('input'));
  }


  /* ==========================================================================
     3. STICKY NAVBAR GLOW SCROLL LISTENER
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.style.background = 'rgba(7, 10, 19, 0.85)';
      navbar.style.borderBlockEndColor = 'rgba(255, 255, 255, 0.05)';
    } else {
      navbar.style.background = 'var(--glass-bg)';
      navbar.style.borderBlockEndColor = 'var(--glass-border)';
    }
  }, { passive: true });

});
