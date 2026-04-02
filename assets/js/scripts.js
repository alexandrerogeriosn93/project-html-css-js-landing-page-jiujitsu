document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle Logic ---
  const themeToggleBotton = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Verifica preferência salva
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
  }

  themeToggleBotton.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      themeIcon.classList.replace('bi-sun-fill', 'bi-moon-fill');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
    }
  });

  // --- Mobile Menu Toggle ---
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-list > li > a:not(.dropdown > a)');
  const dropdownLink = document.querySelector('.dropdown > a');
  const dropdown = document.querySelector('.dropdown');
  const dropdownLinks = document.querySelectorAll('.dropdown-menu a');

  mobileBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.classList.replace('bi-list', 'bi-x-lg');
    } else {
      icon.classList.replace('bi-x-lg', 'bi-list');
    }
  });

  // Prevent default to toggle dropdown on mobile explicitly
  dropdownLink.addEventListener('click', (e) => {
    if (window.innerWidth < 768) {
      e.preventDefault();
      dropdown.classList.toggle('active');
      const icon = dropdownLink.querySelector('i');
      if(dropdown.classList.contains('active')) {
        icon.classList.replace('bi-chevron-down', 'bi-chevron-up');
      } else {
        icon.classList.replace('bi-chevron-up', 'bi-chevron-down');
      }
    }
  });

  // Fechar menu mobile ao clicar num link de navegação ou sub-link
  const allCloseLinks = [...navLinks, ...dropdownLinks];
  allCloseLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        navMenu.classList.remove('active');
        mobileBtn.querySelector('i').classList.replace('bi-x-lg', 'bi-list');
        dropdown.classList.remove('active');
        dropdownLink.querySelector('i').classList.replace('bi-chevron-up', 'bi-chevron-down');
      }
    });
  });

  // --- Slider Logic ---
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    currentSlide = index;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    slides[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 6000); // 6 seconds per slide
  }

  function stopSlideShow() {
    clearInterval(slideInterval);
  }

  if(nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopSlideShow();
      startSlideShow(); // reinicia o timer
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopSlideShow();
      startSlideShow(); // reinicia o timer
    });
  }

  // --- Touch Support for Mobile ---
  const sliderWrapper = document.querySelector('.slider-wrapper');
  let touchStartX = 0;
  let touchEndX = 0;

  function handleGesture() {
    if (touchEndX < touchStartX - 50) {
      // Swiped left -> Next
      nextSlide();
      stopSlideShow();
      startSlideShow();
    }
    if (touchEndX > touchStartX + 50) {
      // Swiped right -> Previous
      prevSlide();
      stopSlideShow();
      startSlideShow();
    }
  }

  if (sliderWrapper) {
    sliderWrapper.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});

    sliderWrapper.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleGesture();
    }, {passive: true});
  }

  // Iniciar slider automaticamente
  if (slides.length > 0) {
    startSlideShow();
  }

});
