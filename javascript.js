// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const menu = document.getElementById('primaryMenu');

  if (mobileToggle && menu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      
      // Animate hamburger to close icon (optional)
      mobileToggle.querySelector('svg').innerHTML = isOpen 
        ? `<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
        : `<path d="M4 12h16M4 7h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`;
    });
  }
});
this.autoPlayDelay = 5000; // Change to 3000 for 3 seconds


class Slider {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 seconds
        
        this.init();
    }

    init() {
        // Event Listeners
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Dots Navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // Touch/Swipe Support (for mobile)
        let touchStartX = 0;
        let touchEndX = 0;

        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        });

        // Start Auto Play
        this.startAutoPlay();

        // Pause on hover (optional)
        document.querySelector('.slider-container').addEventListener('mouseenter', () => {
            this.stopAutoPlay();
        });

        document.querySelector('.slider-container').addEventListener('mouseleave', () => {
            this.startAutoPlay();
        });
    }

    // Show Specific Slide
    goToSlide(index) {
        // Remove active class from all slides and dots
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));

        // Add active class to current slide and dot
        this.currentSlide = index;
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');

        // Reset auto play
        this.stopAutoPlay();
        this.startAutoPlay();
    }

    // Next Slide
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(this.currentSlide);
    }

    // Previous Slide
    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.goToSlide(this.currentSlide);
    }

    // Keyboard Navigation
    handleKeyboard(e) {
        if (e.key === 'ArrowLeft') this.prevSlide();
        if (e.key === 'ArrowRight') this.nextSlide();
    }

    // Swipe/Touch Navigation
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const difference = startX - endX;

        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                this.nextSlide(); // Swiped left
            } else {
                this.prevSlide(); // Swiped right
            }
        }
    }

    // Auto Play
    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        clearInterval(this.autoPlayInterval);
    }
}

// Initialize Slider on Page Load
document.addEventListener('DOMContentLoaded', () => {
    new Slider();
});

document.addEventListener('DOMContentLoaded', function() {
  const sliderWrapper = document.querySelector('.hero-slider-wrapper');
  if (!sliderWrapper) return;

  const slides = sliderWrapper.querySelectorAll('.hero-slide');
  const prevBtn = document.querySelector('.hero-prev');
  const nextBtn = document.querySelector('.hero-next');
  const pagination = document.querySelector('.hero-pagination');
  const progressFill = document.querySelector('.hero-progress-fill');

  let currentIndex = 0;
  let autoplayInterval;
  let progressInterval;
  const autoplayDuration = 6000; // 6 seconds
  const totalSlides = slides.length;

  // Create Pagination Dots
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('hero-dot');
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    pagination.appendChild(dot);
  });

  const dots = pagination.querySelectorAll('.hero-dot');

  // Update Slide with Animation
  function updateSlide(index, direction = 'next') {
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'prev');
      
      if (i === index) {
        slide.classList.add('active');
      } else if (direction === 'next' && i < index) {
        slide.classList.add('prev');
      } else if (direction === 'prev' && i > index) {
        slide.classList.add('prev');
      }
    });

    // Update Pagination
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    currentIndex = index;
  }

  // Navigation Functions
  function goToSlide(index) {
    const direction = index > currentIndex ? 'next' : 'prev';
    updateSlide(index, direction);
    resetAutoplay();
  }

  function nextSlide() {
    const nextIndex = (currentIndex + 1) % totalSlides;
    updateSlide(nextIndex, 'next');
  }

  function prevSlide() {
    const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlide(prevIndex, 'prev');
  }

  // Progress Bar Animation
  function animateProgress() {
    let progress = 0;
    const increment = 100 / (autoplayDuration / 100);
    
    progressInterval = setInterval(() => {
      progress += increment;
      progressFill.style.width = `${Math.min(progress, 100)}%`;
      
      if (progress >= 100) {
        clearInterval(progressInterval);
      }
    }, 100);
  }

  // Autoplay
  function startAutoplay() {
    progressFill.style.width = '0%';
    animateProgress();
    
    autoplayInterval = setInterval(() => {
      nextSlide();
      progressFill.style.width = '0%';
      animateProgress();
    }, autoplayDuration);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
    clearInterval(progressInterval);
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Event Listeners
  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  // Pause on Hover
  sliderWrapper.addEventListener('mouseenter', stopAutoplay);
  sliderWrapper.addEventListener('mouseleave', startAutoplay);

  // Touch/Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;
  let touchStartY = 0;
  let touchEndY = 0;

  sliderWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  sliderWrapper.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // Only swipe if horizontal movement is greater than vertical
    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 50) {
        nextSlide();
        resetAutoplay();
      } else if (diffX < -50) {
        prevSlide();
        resetAutoplay();
      }
    }
  }

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      resetAutoplay();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      resetAutoplay();
    }
  });

  // Initialize
  updateSlide(0);
  startAutoplay();

  // Intersection Observer for Performance
  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startAutoplay();
      } else {
        stopAutoplay();
      }
    });
  }, observerOptions);

  observer.observe(sliderWrapper);
});


 const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.service-card').forEach(card => {
    observer.observe(card);
  });


  // Scroll-triggered animation for service cards
    function revealServices() {
      const cards = document.querySelectorAll('.service-card');
      const triggerBottom = window.innerHeight * 0.92;
      cards.forEach((card, idx) => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom) {
          setTimeout(() => {
            card.classList.add('active');
          }, idx * 180); // stagger animation
        }
      });
    }
    window.addEventListener('scroll', revealServices);
    window.addEventListener('load', revealServices);

