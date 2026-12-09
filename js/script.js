/* ==========================================================================
   REVERSE CODING CHAMPIONSHIP 2027 — ACM × CODERS CLUB
   Configurable Registration URL + Interactive Frontend Logic
   ========================================================================== */

/**
 * Official Google Form URL for participant registration.
 * All "REGISTER NOW" buttons across the site read from this single variable.
 */
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdPrzowyHLIfMziWDKMoBQfuih9eVC3E44kFu9i4QwgiyixwQ/viewform?usp=publish-editor';

/**
 * Competition timestamps in IST (+05:30).
 * Start: January 10, 2027, 1:00 PM IST
 * End:   January 10, 2027, 2:30 PM IST (90 minutes)
 */
const EVENT_START_MS = new Date('2027-01-10T13:00:00+05:30').getTime();
const EVENT_END_MS = new Date('2027-01-10T14:30:00+05:30').getTime();

/**
 * Background soundtrack configuration ("Try" by Jakey Krumm).
 * Volume fixed at 50% (0.5), continuous loop enabled, auto-plays on open
 * (with seamless first-interaction resume if blocked by browser policy).
 */
const BACKGROUND_AUDIO = {
  artist: 'Jakey Krumm',
  youtubeVideoId: 'tgt1CT4GqNw',
  volume: 0.5,
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initLucideIcons();
  initRegisterLinks();
  initStickyHeaderAndNav();
  initMobileMenu();
  initCountdownTimer();
  initHeroTerminalDemo(prefersReducedMotion);
  initScrollReveal(prefersReducedMotion);
  initStatCounters(prefersReducedMotion);
  initMouseGlow(prefersReducedMotion);
  initProfessorsCarousel(prefersReducedMotion);
  initBackgroundMusic();
});

/**
 * Initialize Lucide SVG icons safely if the CDN script loaded.
 */
function initLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * Bind GOOGLE_FORM_URL to every registration button on the page.
 */
function initRegisterLinks() {
  const registerButtons = document.querySelectorAll('[data-register-link]');
  registerButtons.forEach((btn) => {
    btn.setAttribute('href', GOOGLE_FORM_URL);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Add blur/border to sticky header on scroll and highlight active section links.
 */
function initStickyHeaderAndNav() {
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const trackedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateHeaderState() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }

    const scrollMarker = window.scrollY + 140;
    let activeId = '#home';

    for (const section of trackedSections) {
      if (section.offsetTop <= scrollMarker) {
        activeId = `#${section.id}`;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === activeId);
    });
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

/**
 * Accessible mobile hamburger menu open/close behavior.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  const mobileLinks = mobileMenu.querySelectorAll('a');

  function setMenuOpen(isOpen) {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.hidden = !isOpen;
  }

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * Live countdown timer targeting January 10, 2027, 1:00 PM IST.
 * Handles upcoming, event-started, and event-ended states.
 */
function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const statusEl = document.getElementById('countdown-status');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !statusEl) return;

  const pad2 = (num) => String(Math.max(0, num)).padStart(2, '0');

  function renderRemaining(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad2(days);
    hoursEl.textContent = pad2(hours);
    minutesEl.textContent = pad2(minutes);
    secondsEl.textContent = pad2(seconds);
  }

  function tick() {
    const now = Date.now();

    if (now < EVENT_START_MS) {
      renderRemaining(EVENT_START_MS - now);
      statusEl.textContent = 'COUNTDOWN TO COMPETITION START (IST)';
      statusEl.style.color = 'var(--blue-primary)';
    } else if (now >= EVENT_START_MS && now < EVENT_END_MS) {
      renderRemaining(EVENT_END_MS - now);
      statusEl.textContent = 'EVENT STARTED — 90-MINUTE CHALLENGE IN PROGRESS';
      statusEl.style.color = 'var(--blue-sky)';
    } else {
      renderRemaining(0);
      statusEl.textContent = 'EVENT ENDED — THANK YOU FOR PARTICIPATING';
      statusEl.style.color = 'var(--text-secondary)';
    }
  }

  tick();
  setInterval(tick, 1000);
}

/**
 * Decorative input-output probe preview in the Hero terminal.
 * Displays sample decorative probes only (not competition challenges).
 */
function initHeroTerminalDemo(prefersReducedMotion) {
  const inputEl = document.getElementById('demo-input');
  const outputEl = document.getElementById('demo-output');
  const logicEl = document.getElementById('demo-logic');
  const cycleBtn = document.getElementById('probe-cycle-btn');

  if (!inputEl || !outputEl || !logicEl) return;

  const samples = [
    { input: '5, 10, 15', output: '30', logic: '???' },
    { input: '2, 4, 8', output: '16', logic: '???' },
    { input: '7, 3, 9', output: '19', logic: '???' },
    { input: '12, 6, 4', output: '22', logic: '???' },
  ];

  let currentIndex = 0;

  function showSample(index) {
    const sample = samples[index % samples.length];
    inputEl.textContent = sample.input;
    outputEl.textContent = sample.output;
    logicEl.textContent = sample.logic;
  }

  if (cycleBtn) {
    cycleBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % samples.length;
      showSample(currentIndex);
    });
  }

  if (!prefersReducedMotion) {
    setInterval(() => {
      currentIndex = (currentIndex + 1) % samples.length;
      showSample(currentIndex);
    }, 4500);
  }
}

/**
 * Reveal sections/cards smoothly as they enter the viewport.
 */
function initScrollReveal(prefersReducedMotion) {
  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -36px 0px',
    }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/**
 * Animate competition statistic counters once when scrolled into view.
 */
function initStatCounters(prefersReducedMotion) {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-count')) || 0;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 900;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(frame);
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/**
 * Subtle mouse-follow ambient glow on desktop pointer devices.
 */
function initMouseGlow(prefersReducedMotion) {
  const glowEl = document.getElementById('mouse-glow');
  if (!glowEl || prefersReducedMotion) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let mouseX = -9999;
  let mouseY = -9999;
  let rafPending = false;

  function updatePosition() {
    rafPending = false;
    glowEl.style.transform = `translate3d(${mouseX - 210}px, ${mouseY - 210}px, 0)`;
  }

  window.addEventListener(
    'mousemove',
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!glowEl.classList.contains('active')) {
        glowEl.classList.add('active');
      }
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updatePosition);
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    glowEl.classList.remove('active');
  });
}

/**
 * Hidden background soundtrack controller ("Try" by Jakey Krumm).
 * - Volume: 50% (0.5)
 * - Loop: enabled continuously
 * - UI: completely hidden
 * - Autoplay: plays immediately on entry; if blocked by browser policy,
 *   starts automatically on the first user gesture anywhere on the page.
 */
function initBackgroundMusic() {
  const audioEl = document.getElementById('bg-audio');
  if (!audioEl) return;

  let mode = 'checking'; // 'html5' | 'youtube' | 'unavailable'
  let isPlaying = false;
  let ytPlayer = null;
  let ytReady = false;

  audioEl.volume = BACKGROUND_AUDIO.volume;
  audioEl.loop = true;

  function clearInteractionListeners() {
    document.removeEventListener('pointerdown', handleFirstInteraction);
    document.removeEventListener('click', handleFirstInteraction);
    document.removeEventListener('keydown', handleFirstInteraction);
    document.removeEventListener('touchstart', handleFirstInteraction);
  }

  function loadYouTubePlayer() {
    if (mode === 'youtube' || mode === 'unavailable' || mode === 'html5') return;

    if (window.location.protocol === 'file:') {
      mode = 'unavailable';
      return;
    }

    mode = 'youtube';

    const createPlayer = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new window.YT.Player('yt-audio-player', {
        height: '1',
        width: '1',
        videoId: BACKGROUND_AUDIO.youtubeVideoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: BACKGROUND_AUDIO.youtubeVideoId,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            ytReady = true;
            event.target.setVolume(Math.round(BACKGROUND_AUDIO.volume * 100));
            event.target.playVideo();
          },
          onAutoplayBlocked: () => {
            isPlaying = false;
          },
          onStateChange: (event) => {
            if (!window.YT || !window.YT.PlayerState) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              isPlaying = true;
              clearInteractionListeners();
            } else if (event.data === window.YT.PlayerState.ENDED) {
              event.target.seekTo(0);
              event.target.playVideo();
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              isPlaying = false;
            }
          },
          onError: () => {
            mode = 'unavailable';
            isPlaying = false;
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        createPlayer();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }
  }

  function startPlayback() {
    if (mode === 'html5') {
      audioEl.volume = BACKGROUND_AUDIO.volume;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            isPlaying = true;
            clearInteractionListeners();
          })
          .catch(() => {
            isPlaying = false;
          });
      }
    } else if (mode === 'youtube' && ytReady && ytPlayer) {
      ytPlayer.setVolume(Math.round(BACKGROUND_AUDIO.volume * 100));
      ytPlayer.playVideo();
    }
  }

  audioEl.addEventListener('canplay', () => {
    mode = 'html5';
    startPlayback();
  });

  const sourceEl = audioEl.querySelector('source');
  if (sourceEl) {
    sourceEl.addEventListener('error', loadYouTubePlayer);
  }
  audioEl.addEventListener('error', loadYouTubePlayer);

  audioEl.load();

  // Seamless fallback if the browser blocks unmuted autoplay on initial load
  function handleFirstInteraction() {
    if (!isPlaying && mode !== 'unavailable') {
      startPlayback();
    }
  }

  document.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
  document.addEventListener('click', handleFirstInteraction, { passive: true });
  document.addEventListener('keydown', handleFirstInteraction, { passive: true });
  document.addEventListener('touchstart', handleFirstInteraction, { passive: true });
}

/**
 * Interactive carousel for the Professors section.
 * Supports buttons, dots, keyboard arrows, touch swipe, and auto-advance.
 */
function initProfessorsCarousel(prefersReducedMotion) {
  const carousel = document.getElementById('prof-carousel');
  const track = document.getElementById('prof-track');
  const prevBtn = document.getElementById('prof-prev-btn');
  const nextBtn = document.getElementById('prof-next-btn');
  const dotsWrap = document.getElementById('prof-dots');
  const counterEl = document.getElementById('prof-counter');

  if (!carousel || !track || !prevBtn || !nextBtn || !dotsWrap) return;

  const slides = Array.from(track.querySelectorAll('.prof-slide'));
  const dots = Array.from(dotsWrap.querySelectorAll('.prof-dot'));
  if (!slides.length) return;

  let current = 0;
  let timerId = null;
  let touchStartX = 0;

  function goToSlide(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;

    dots.forEach((dot, idx) => {
      const active = idx === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    if (counterEl) {
      const pad = (n) => String(n).padStart(2, '0');
      counterEl.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
    }
  }

  function stopAutoPlay() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startAutoPlay() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoPlay();
    timerId = setInterval(() => {
      goToSlide(current + 1);
    }, 5000);
  }

  prevBtn.addEventListener('click', () => {
    goToSlide(current - 1);
    startAutoPlay();
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(current + 1);
    startAutoPlay();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      startAutoPlay();
    });
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      goToSlide(current - 1);
      startAutoPlay();
    } else if (event.key === 'ArrowRight') {
      goToSlide(current + 1);
      startAutoPlay();
    }
  });

  carousel.addEventListener('mouseenter', stopAutoPlay);
  carousel.addEventListener('mouseleave', startAutoPlay);
  carousel.addEventListener('focusin', stopAutoPlay);
  carousel.addEventListener('focusout', startAutoPlay);

  track.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
      stopAutoPlay();
    },
    { passive: true }
  );

  track.addEventListener(
    'touchend',
    (event) => {
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 40) {
        goToSlide(deltaX < 0 ? current + 1 : current - 1);
      }
      startAutoPlay();
    },
    { passive: true }
  );

  goToSlide(0);
  startAutoPlay();
}
