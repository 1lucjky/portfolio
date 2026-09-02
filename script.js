(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const refreshIcons = function () {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  };

  const setIcon = function (container, name, className) {
    container.innerHTML = '<i data-lucide="' + name + '" class="' + (className || 'w-5 h-5') + '"></i>';
    refreshIcons();
  };

  refreshIcons();

  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const heroVideo = document.getElementById('heroVideo');
  const toggleAudioBtn = document.getElementById('toggleAudioBtn');
  const togglePlayBtn = document.getElementById('togglePlayBtn');
  const openVideoModal = document.getElementById('openVideoModal');
  const closeVideoModal = document.getElementById('closeVideoModal');
  const videoModal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideo');
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  const sectionIds = ['about', 'experience', 'work', 'skills', 'contact'];

  let menuOpen = false;

  const setMenuOpen = function (open) {
    menuOpen = open;
    mobileMenu.classList.toggle('hidden', !open);
    mobileMenu.classList.toggle('flex', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    setIcon(mobileMenuBtn, open ? 'x' : 'menu');
  };

  mobileMenuBtn.addEventListener('click', function () {
    setMenuOpen(!menuOpen);
  });

  mobileMenu.querySelectorAll('.mobile-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  toggleAudioBtn.addEventListener('click', function () {
    heroVideo.muted = !heroVideo.muted;
    setIcon(toggleAudioBtn, heroVideo.muted ? 'volume-x' : 'volume-2', 'w-4 h-4');
  });

  const updatePlayIcon = function () {
    setIcon(togglePlayBtn, heroVideo.paused ? 'play' : 'pause', 'w-4 h-4');
  };

  togglePlayBtn.addEventListener('click', function () {
    if (heroVideo.paused) {
      heroVideo.play().catch(function () {});
    } else {
      heroVideo.pause();
    }
  });

  heroVideo.addEventListener('play', updatePlayIcon);
  heroVideo.addEventListener('pause', updatePlayIcon);

  const closeModal = function () {
    videoModal.classList.add('hidden');
    videoModal.classList.remove('flex');
    modalVideo.pause();
    document.body.style.overflow = '';
  };

  openVideoModal.addEventListener('click', function () {
    videoModal.classList.remove('hidden');
    videoModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    modalVideo.play().catch(function () {});
  });

  closeVideoModal.addEventListener('click', closeModal);

  videoModal.addEventListener('click', function (event) {
    if (event.target === videoModal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !videoModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  const onScroll = function () {
    header.classList.toggle('header-scrolled', window.scrollY > 24);

    let currentId = 'top';
    const offset = 140;
    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= offset) {
        currentId = id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle('nav-active', link.getAttribute('href') === '#' + currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealElements = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion) {
    revealElements.forEach(function (element) {
      element.classList.add('reveal-visible');
    });
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add('reveal-visible');
    });
  }
})();
