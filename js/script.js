/* ============================================================================
   MOHAMED REDA — BLACK & WHITE EDITORIAL PORTFOLIO SCRIPT
   1. Three-theme system (White Editorial, Dark Editorial, Pure Black)
   2. Fullscreen navigation overlay
   3. Hero & scroll reveal animations
   4. Active header section highlight
   5. Automatic per-project image slideshows
   6. Category filtering across Social Media, Thumbnails & Reels
   7. 16:9 Thumbnail detailed preview modal
   8. Cinematic reel gallery and video lightbox
   9. Hash-routed project case study detail view
   9. Contact form validation & footer year
   ============================================================================ */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'mr-portfolio-theme';
  const THEME_META_COLORS = {
    white: '#ffffff',
    dark: '#141414',
    black: '#000000',
  };

  const reducedMotionQuery =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  const PROJECT_DETAILS = {
    eskava: { description: 'Five-slide campaign for specialty coffee.' },
    ishbilia: { description: 'A four-post series with one visual identity.' },
    'aqrablak-02': { description: 'Social campaign visuals for Aqrablak.' },
    'aqrablak-03': { description: 'A compact announcement campaign for Aqrablak.' },
    'eid-campaign': { description: 'Seasonal Eid visuals with a consistent look.' },
    zamzam: { description: 'Two coordinated social media visuals.' },
    'aqrablak-01': { description: 'A key visual for Aqrablak social channels.' },
    mgm3: { description: 'A focused social media visual.' },
    'thumbnail-01': { description: 'A bold thumbnail with a clear focal point.' },
    'thumbnail-02': { description: 'A cinematic chess-themed thumbnail.' },
    'commercial-ad': { description: 'A short commercial edit with rhythmic cuts.' },
    'hasad-reel': { description: 'A fast-paced short-form reel for Hasad.' },
    'real-estate-reel': { description: 'A promotional reel for real estate.' },
    'real-educational-Ad': { description: 'A short promotional reel for Certira.' },
  };

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function formatTwoDigits(num) {
    return num < 10 ? '0' + num : String(num);
  }

  /* --------------------------------------------------------------------------
     1. THREE-THEME SYSTEM (WHITE DEFAULT, DARK EDITORIAL, PURE BLACK)
     -------------------------------------------------------------------------- */
  function initThemeSystem() {
    const root = document.documentElement;
    const themeButtons = document.querySelectorAll('[data-theme-option]');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    if (!themeButtons.length) return;

    function applyTheme(theme, persist) {
      const validTheme =
        theme === 'dark' || theme === 'black' || theme === 'white' ? theme : 'white';

      root.setAttribute('data-theme', validTheme);

      themeButtons.forEach(function (btn) {
        const isCurrent = btn.getAttribute('data-theme-option') === validTheme;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      if (metaTheme) {
        metaTheme.setAttribute('content', THEME_META_COLORS[validTheme]);
      }

      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, validTheme);
        } catch (_) {
          /* Ignore storage write restrictions */
        }
      }
    }

    let initialTheme = 'white';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'white' || saved === 'dark' || saved === 'black') {
        initialTheme = saved;
      }
    } catch (_) {
      /* Default to White Editorial */
    }

    applyTheme(initialTheme, false);

    themeButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const chosen = button.getAttribute('data-theme-option');
        applyTheme(chosen, true);
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. COMPACT HEADER — HIDE ON SCROLL DOWN, REVEAL ON SCROLL UP
     -------------------------------------------------------------------------- */
  function initHeaderAutoHide() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScrollY = window.scrollY || 0;
    let framePending = false;

    function updateHeader() {
      if (framePending) return;
      framePending = true;

      window.requestAnimationFrame(function () {
        const currentScrollY = window.scrollY || 0;
        const movement = currentScrollY - lastScrollY;

        if (currentScrollY < 72) {
          header.classList.remove('is-hidden');
        } else if (movement > 7 && currentScrollY > 140) {
          header.classList.add('is-hidden');
        } else if (movement < -7) {
          header.classList.remove('is-hidden');
        }

        lastScrollY = currentScrollY;
        framePending = false;
      });
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* --------------------------------------------------------------------------
     3. HERO & SCROLL REVEAL ANIMATIONS
     -------------------------------------------------------------------------- */
  function initReveal() {
    const heroRevealItems = document.querySelectorAll('.hero-reveal');
    const revealItems = document.querySelectorAll('.reveal');

    if (heroRevealItems.length) {
      if (prefersReducedMotion()) {
        heroRevealItems.forEach(function (el) {
          el.classList.add('is-visible');
        });
      } else {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            heroRevealItems.forEach(function (el) {
              el.classList.add('is-visible');
            });
          });
        });
      }
    }

    if (!revealItems.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     4. ACTIVE HEADER NAVIGATION LINK
     -------------------------------------------------------------------------- */
  function initActiveNavHighlight() {
    const navLinks = document.querySelectorAll('.header-quick-nav a');
    const targets = document.querySelectorAll('#work, #about, #contact');

    if (!navLinks.length || !targets.length || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          const activeId = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + activeId);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    targets.forEach(function (target) {
      observer.observe(target);
    });
  }

  /* --------------------------------------------------------------------------
     5. AUTOMATIC PER-PROJECT IMAGE SLIDESHOWS
     -------------------------------------------------------------------------- */
  function initProjectSlideshows() {
    const containers = document.querySelectorAll('[data-slideshow]');
    if (!containers.length) {
      return {
        refreshAll: function () { },
        setDetailViewActive: function () { },
      };
    }

    let detailViewActive = false;
    const controllers = [];

    const visibilityObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              const ctrl = entry.target._slideshowController;
              if (!ctrl) return;
              ctrl.setInView(entry.isIntersecting);
            });
          },
          { threshold: 0.15 }
        )
        : null;

    containers.forEach(function (container) {
      const slides = container.querySelectorAll('.project-slide');
      if (slides.length <= 1) return;

      const projectItem = container.closest('.project-item');
      const bars = container.querySelectorAll('.slideshow-bar');
      const countEl = container.querySelector('[data-slideshow-count]');
      const intervalMs = Number(container.getAttribute('data-interval')) || 3500;

      let activeIndex = 0;
      let timerId = null;
      let isInView = !visibilityObserver;
      let isHovered = false;
      let isFocused = false;

      function renderSlide(index) {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, idx) {
          slide.classList.toggle('is-active', idx === activeIndex);
        });

        bars.forEach(function (bar, idx) {
          bar.classList.toggle('is-active', idx === activeIndex);
        });

        if (countEl) {
          countEl.textContent =
            formatTwoDigits(activeIndex + 1) + ' / ' + formatTwoDigits(slides.length);
        }
      }

      function stopTimer() {
        if (timerId !== null) {
          clearInterval(timerId);
          timerId = null;
        }
      }

      // Manual arrows change only this project's image; they never open a case-study page.
      const prevButton = container.querySelector('[data-slide-prev]');
      const nextButton = container.querySelector('[data-slide-next]');

      if (prevButton) {
        prevButton.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          renderSlide(activeIndex - 1);
        });
      }

      if (nextButton) {
        nextButton.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          renderSlide(activeIndex + 1);
        });
      }

      function canRun() {
        const isItemHidden = projectItem && projectItem.classList.contains('is-hidden');
        return (
          !detailViewActive &&
          !document.hidden &&
          !prefersReducedMotion() &&
          isInView &&
          !isHovered &&
          !isFocused &&
          !isItemHidden
        );
      }

      function syncTimer() {
        if (canRun()) {
          if (timerId === null) {
            timerId = setInterval(function () {
              renderSlide(activeIndex + 1);
            }, intervalMs);
          }
        } else {
          stopTimer();
        }
      }

      const controller = {
        setInView: function (visible) {
          isInView = visible;
          syncTimer();
        },
        sync: syncTimer,
      };

      controllers.push(controller);

      if (projectItem) {
        projectItem._slideshowController = controller;

        projectItem.addEventListener('mouseenter', function () {
          isHovered = true;
          syncTimer();
        });

        projectItem.addEventListener('mouseleave', function () {
          isHovered = false;
          syncTimer();
        });

        projectItem.addEventListener('focusin', function () {
          isFocused = true;
          syncTimer();
        });

        projectItem.addEventListener('focusout', function (event) {
          if (!projectItem.contains(event.relatedTarget)) {
            isFocused = false;
            syncTimer();
          }
        });

        if (visibilityObserver) {
          visibilityObserver.observe(projectItem);
        }
      }

      syncTimer();
    });

    function refreshAll() {
      controllers.forEach(function (ctrl) {
        ctrl.sync();
      });
    }

    document.addEventListener('visibilitychange', refreshAll);

    if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener('change', refreshAll);
    }

    return {
      refreshAll: refreshAll,
      setDetailViewActive: function (isActive) {
        detailViewActive = isActive;
        refreshAll();
      },
    };
  }

  /* --------------------------------------------------------------------------
     6. CATEGORY FILTERING ACROSS SEPARATED WORK GROUPS
     -------------------------------------------------------------------------- */
  function initProjectFilter(slideshowManager) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workGroups = document.querySelectorAll('[data-work-group]');
    const projectItems = document.querySelectorAll('.project-item');

    if (!filterButtons.length || !projectItems.length) return;

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const selectedCategory = button.getAttribute('data-filter');

        filterButtons.forEach(function (btn) {
          const isMatch = btn === button;
          btn.classList.toggle('is-active', isMatch);
          btn.setAttribute('aria-pressed', String(isMatch));
        });

        workGroups.forEach(function (group) {
          const groupCategory = group.getAttribute('data-work-group');
          const showGroup =
            selectedCategory === 'all' || groupCategory === selectedCategory;

          group.classList.toggle('is-hidden', !showGroup);
          if (showGroup) {
            const header = group.querySelector('.work-group__header');
            if (header) {
              header.classList.add('is-visible');
            }
          }
        });

        projectItems.forEach(function (item) {
          const itemCategory = item.getAttribute('data-category');
          const shouldShow =
            selectedCategory === 'all' || itemCategory === selectedCategory;

          item.classList.toggle('is-hidden', !shouldShow);
          if (shouldShow) {
            item.classList.add('is-visible');
          }
        });

        if (slideshowManager) {
          slideshowManager.refreshAll();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. 16:9 THUMBNAIL DETAILED PREVIEW MODAL
     -------------------------------------------------------------------------- */
  function initThumbnailModal() {
    const modal = document.getElementById('thumbnailModal');
    const closeBtn = document.getElementById('thumbnailModalClose');
    const prevBtn = document.getElementById('thumbnailModalPrev');
    const nextBtn = document.getElementById('thumbnailModalNext');
    const titleEl = document.getElementById('thumbnailModalTitle');
    const imgEl = document.getElementById('thumbnailModalImg');
    const counterEl = document.getElementById('thumbnailModalCounter');
    const caseLinkEl = document.getElementById('thumbnailModalCaseLink');
    const triggers = document.querySelectorAll('[data-thumbnail-preview]');
    const thumbnailCards = Array.from(
      document.querySelectorAll('.work-group--thumbnails .project-item[data-project-id]')
    );

    if (!modal || !triggers.length || !thumbnailCards.length) return null;

    const items = thumbnailCards.map(function (card) {
      const img = card.querySelector('.project-thumbnail-img');
      const titleNode = card.querySelector('.project-title');
      return {
        id: card.getAttribute('data-project-id'),
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        title: titleNode ? titleNode.textContent.trim() : 'Thumbnail Design',
      };
    });

    let activeIndex = 0;
    let lastTrigger = null;
    let closeTimer = null;

    function renderModalItem(index) {
      activeIndex = (index + items.length) % items.length;
      const item = items[activeIndex];

      if (imgEl) {
        imgEl.src = item.src;
        imgEl.alt = item.alt || item.title;
      }
      if (titleEl) {
        titleEl.textContent = item.title;
      }
      if (counterEl) {
        counterEl.textContent =
          formatTwoDigits(activeIndex + 1) + ' / ' + formatTwoDigits(items.length);
      }
      if (caseLinkEl) {
        caseLinkEl.setAttribute('href', '#project/' + item.id);
      }
    }

    function openModal(index, triggerEl) {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      lastTrigger = triggerEl || document.activeElement;
      renderModalItem(index);

      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      requestAnimationFrame(function () {
        modal.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    }

    function closeModal(restoreFocus) {
      if (modal.hidden && !modal.classList.contains('is-open')) return;

      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      closeTimer = setTimeout(function () {
        if (!modal.classList.contains('is-open')) {
          modal.hidden = true;
        }
      }, 380);

      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const idx = Number(trigger.getAttribute('data-thumbnail-preview')) || 0;
        openModal(idx, trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeModal(true);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        renderModalItem(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        renderModalItem(activeIndex + 1);
      });
    }

    if (caseLinkEl) {
      caseLinkEl.addEventListener('click', function () {
        closeModal(false);
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal || event.target.classList.contains('thumbnail-modal__stage')) {
        closeModal(true);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeModal(true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderModalItem(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderModalItem(activeIndex + 1);
      }
    });

    return { close: closeModal };
  }

  /* --------------------------------------------------------------------------
     8. CINEMATIC REEL GALLERY + VIDEO LIGHTBOX
     -------------------------------------------------------------------------- */
  function initVideoLightbox() {
    const modal = document.getElementById('videoLightbox');
    const player = document.getElementById('videoLightboxPlayer');
    const playerSource = player ? player.querySelector('source') : null;
    const closeBtn = document.getElementById('videoLightboxClose');
    const fullscreenBtn = document.getElementById('videoLightboxFullscreen');
    const stage = document.getElementById('videoLightboxStage');
    const prevBtn = document.getElementById('videoLightboxPrev');
    const nextBtn = document.getElementById('videoLightboxNext');
    const titleEl = document.getElementById('videoLightboxTitle');
    const categoryEl = document.getElementById('videoLightboxCategory');
    const counterEl = document.getElementById('videoLightboxCounter');
    const reelGrid = document.querySelector('.work-group--reels .projects-grid--reels');
    const cards = reelGrid
      ? Array.from(reelGrid.querySelectorAll('.project-item[data-project-id]'))
      : [];

    if (!modal || !player || !playerSource || !cards.length) return null;

    // Shuffle the display order on each page visit; each video remains paired with its own title and source.
    for (let i = cards.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[randomIndex]] = [cards[randomIndex], cards[i]];
    }

    cards.forEach(function (card, index) {
      reelGrid.appendChild(card);
      const trigger = card.querySelector('[data-video-open]');
      if (!trigger) return;

      let indexBadge = trigger.querySelector('.video-card__index');
      if (!indexBadge) {
        indexBadge = document.createElement('span');
        indexBadge.className = 'video-card__index';
        indexBadge.setAttribute('aria-hidden', 'true');
        trigger.appendChild(indexBadge);
      }
      indexBadge.textContent = formatTwoDigits(index + 1);
    });

    const items = cards.map(function (card) {
      const video = card.querySelector('.project-video');
      const source = video ? video.querySelector('source') : null;
      const titleNode = card.querySelector('.project-title');
      const categoryNode = card.querySelector('.project-category');
      const trigger = card.querySelector('[data-video-open]');

      return {
        card: card,
        video: video,
        trigger: trigger,
        src: source ? source.getAttribute('src') : '',
        poster: video ? video.getAttribute('poster') || '' : '',
        title: titleNode ? titleNode.textContent.trim() : 'Selected Reel',
        category: categoryNode ? categoryNode.textContent.trim() : 'Reels & Video Editing',
      };
    }).filter(function (item) {
      return Boolean(item.video && item.src && item.trigger);
    });

    if (!items.length) return null;

    let activeIndex = 0;
    let lastTrigger = null;
    let closeTimer = null;
    let previousBodyOverflow = '';

    function pauseCardPreviews() {
      items.forEach(function (item) {
        if (!item.video) return;
        item.video.pause();
        item.card.querySelector('.project-media--video')?.classList.remove('is-previewing');
        try {
          item.video.currentTime = 0;
        } catch (_) {
          /* The preview may not have loaded metadata yet. */
        }
      });
    }

    function syncFullscreenButton() {
      if (!fullscreenBtn) return;
      const isFullscreen = Boolean(stage && document.fullscreenElement === stage);
      fullscreenBtn.setAttribute('aria-pressed', String(isFullscreen));
      fullscreenBtn.setAttribute(
        'aria-label',
        isFullscreen ? 'Exit full screen' : 'View video full screen'
      );
      const label = fullscreenBtn.querySelector('span:last-child');
      if (label) label.textContent = isFullscreen ? 'EXIT FULL SCREEN' : 'FULL SCREEN';
    }

    function toggleFullscreen() {
      if (!stage) return;

      if (document.fullscreenElement === stage && document.exitFullscreen) {
        document.exitFullscreen().catch(function () { });
        return;
      }

      if (typeof stage.requestFullscreen === 'function') {
        const request = stage.requestFullscreen();
        if (request && typeof request.catch === 'function') {
          request.catch(function () {
            if (typeof player.webkitEnterFullscreen === 'function') {
              player.webkitEnterFullscreen();
            }
          });
        }
      } else if (typeof player.webkitEnterFullscreen === 'function') {
        player.webkitEnterFullscreen();
      } else if (typeof player.requestFullscreen === 'function') {
        player.requestFullscreen().catch(function () { });
      }
    }

    function renderItem(index) {
      activeIndex = (index + items.length) % items.length;
      const item = items[activeIndex];

      player.pause();
      playerSource.setAttribute('src', item.src);
      if (item.poster) {
        player.setAttribute('poster', item.poster);
      } else {
        player.removeAttribute('poster');
      }
      player.load();

      if (titleEl) titleEl.textContent = item.title;
      if (categoryEl) categoryEl.textContent = item.category;
      if (counterEl) {
        counterEl.textContent =
          formatTwoDigits(activeIndex + 1) + ' / ' + formatTwoDigits(items.length);
      }

      const playPromise = player.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          /* Native controls remain available when autoplay is blocked. */
        });
      }
    }

    function openModal(index, trigger) {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      lastTrigger = trigger || document.activeElement;
      pauseCardPreviews();
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      renderItem(index);

      requestAnimationFrame(function () {
        modal.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    }

    function closeModal(restoreFocus) {
      if (modal.hidden && !modal.classList.contains('is-open')) return;

      if (stage && document.fullscreenElement === stage && document.exitFullscreen) {
        document.exitFullscreen().catch(function () { });
      }
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      player.pause();
      player.removeAttribute('poster');
      playerSource.removeAttribute('src');
      player.load();
      document.body.style.overflow = previousBodyOverflow;

      closeTimer = setTimeout(function () {
        if (!modal.classList.contains('is-open')) modal.hidden = true;
      }, 380);

      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    items.forEach(function (item, index) {
      item.video.muted = true;
      item.video.loop = true;
      item.video.playsInline = true;
      item.video.controls = false;

      const media = item.card.querySelector('.project-media--video');
      item.card.addEventListener('pointerenter', function (event) {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        if (prefersReducedMotion() || modal.classList.contains('is-open')) return;
        const playPromise = item.video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(function () {
            if (media) media.classList.add('is-previewing');
          }).catch(function () {
            /* A static poster remains visible when preview playback is unavailable. */
          });
        }
      });

      item.card.addEventListener('pointerleave', function () {
        item.video.pause();
        if (media) media.classList.remove('is-previewing');
        try {
          item.video.currentTime = 0;
        } catch (_) {
          /* Ignore if media metadata has not loaded. */
        }
      });

      item.trigger.addEventListener('click', function () {
        openModal(index, item.trigger);
      });
    });

    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', toggleFullscreen);
      document.addEventListener('fullscreenchange', syncFullscreenButton);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeModal(true);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        renderItem(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        renderItem(activeIndex + 1);
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal(true);
    });

    document.addEventListener('keydown', function (event) {
      if (!modal.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        closeModal(true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        renderItem(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        renderItem(activeIndex + 1);
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        toggleFullscreen();
      }
    });

    return { close: closeModal };
  }

  /* --------------------------------------------------------------------------
     8. HASH-ROUTED PROJECT CASE STUDY DETAIL VIEW (#project/<id>)
     -------------------------------------------------------------------------- */
  function initCaseStudyRouter(slideshowManager, overlayController, thumbnailModalController) {
    const mainContent = document.getElementById('main-content');
    const caseStudyView = document.getElementById('caseStudyView');

    if (!mainContent || !caseStudyView) return;

    const projectElements = Array.from(document.querySelectorAll('.project-item[data-project-id]'));
    const projectOrder = projectElements.map(function (el) {
      return el.getAttribute('data-project-id');
    });

    const titleEl = document.getElementById('caseStudyTitle');
    const categoryEl = document.getElementById('caseStudyCategory');
    const descEl = document.getElementById('caseStudyDesc');
    const extLinkEl = document.getElementById('caseStudyExtLink');
    const galleryEl = document.getElementById('caseStudyGallery');
    const prevLinkEl = document.getElementById('caseStudyPrev');
    const prevTitleEl = document.getElementById('caseStudyPrevTitle');
    const nextLinkEl = document.getElementById('caseStudyNext');
    const nextTitleEl = document.getElementById('caseStudyNextTitle');

    function extractProjectData(projectEl) {
      const id = projectEl.getAttribute('data-project-id');
      const categoryType = projectEl.getAttribute('data-category');
      const titleNode = projectEl.querySelector('.project-title');
      const categoryNode = projectEl.querySelector('.project-category');
      const extNode = projectEl.querySelector('a.project-ext');
      const slides = Array.from(
        projectEl.querySelectorAll('.project-slide, .project-static-img, .project-thumbnail-img')
      );
      const video = projectEl.querySelector('.project-video');
      const details = PROJECT_DETAILS[id] || {};

      return {
        id: id,
        categoryType: categoryType,
        title: titleNode ? titleNode.textContent.trim() : id,
        category: categoryNode ? categoryNode.textContent.trim() : '',
        extHref: extNode ? extNode.getAttribute('href') : 'https://www.behance.net/momoooooreda',
        extLabel: extNode ? extNode.textContent.trim() : 'Behance',
        description: details.description || '',
        images: slides.map(function (img) {
          return {
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt') || '',
          };
        }),
        video: video
          ? {
            src: video.querySelector('source')
              ? video.querySelector('source').getAttribute('src')
              : '',
            poster: video.getAttribute('poster') || '',
          }
          : null,
      };
    }

    function pauseAllVideosInDOM() {
      document.querySelectorAll('video').forEach(function (vid) {
        if (!vid.paused) vid.pause();
      });
    }

    function createProjectImageCarousel(images, title, categoryType) {
      const carousel = document.createElement('section');
      const isThumbnail = categoryType === 'thumbnails';
      carousel.className = 'project-carousel ' + (isThumbnail ? 'project-carousel--thumbnail' : 'project-carousel--portrait');
      carousel.setAttribute('aria-label', title + ' image gallery');

      const stage = document.createElement('div');
      stage.className = 'project-carousel__stage';
      stage.setAttribute('role', 'group');
      stage.setAttribute('aria-label', 'Browse project images with the arrows, keyboard, or swipe');
      stage.tabIndex = 0;

      const cards = images.map(function (imageData, index) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'project-carousel__card';
        card.setAttribute('aria-label', 'Show image ' + (index + 1) + ' of ' + images.length);
        card.dataset.imageIndex = String(index);

        const image = document.createElement('img');
        image.src = imageData.src;
        image.alt = imageData.alt || title;
        image.loading = index < 3 ? 'eager' : 'lazy';
        image.decoding = 'async';
        image.draggable = false;
        card.appendChild(image);
        stage.appendChild(card);
        return card;
      });

      let activeIndex = 0;
      let pointerStart = null;
      let ignoreCardClick = false;
      let counter = null;

      function getCardPosition(index) {
        const count = cards.length;
        const forward = (index - activeIndex + count) % count;
        const backward = (activeIndex - index + count) % count;

        if (forward === 0) return 'center';
        if (count === 2) return activeIndex % 2 === 0 ? 'right' : 'left';
        if (forward === backward) return 'hidden';
        if (forward < backward) {
          if (forward === 1) return 'right';
          if (forward === 2) return 'far-right';
        } else {
          if (backward === 1) return 'left';
          if (backward === 2) return 'far-left';
        }
        return 'hidden';
      }

      function render(nextIndex) {
        activeIndex = (nextIndex + cards.length) % cards.length;

        cards.forEach(function (card, index) {
          const position = getCardPosition(index);
          const isActive = index === activeIndex;
          card.dataset.position = position;
          card.setAttribute('aria-pressed', String(isActive));
          card.setAttribute('aria-hidden', String(position === 'hidden'));
          card.tabIndex = position === 'hidden' ? -1 : 0;
        });

        if (counter) {
          counter.textContent = formatTwoDigits(activeIndex + 1) + ' / ' + formatTwoDigits(cards.length);
        }
      }

      cards.forEach(function (card, index) {
        card.addEventListener('click', function () {
          if (ignoreCardClick) {
            ignoreCardClick = false;
            return;
          }
          render(index);
        });
      });

      stage.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          render(activeIndex - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          render(activeIndex + 1);
        }
      });

      stage.addEventListener('pointerdown', function (event) {
        if (event.pointerType === 'mouse') return;
        pointerStart = { x: event.clientX, y: event.clientY };
      }, { passive: true });

      stage.addEventListener('pointerup', function (event) {
        if (!pointerStart) return;
        const deltaX = event.clientX - pointerStart.x;
        const deltaY = event.clientY - pointerStart.y;
        pointerStart = null;

        if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
          ignoreCardClick = true;
          render(activeIndex + (deltaX < 0 ? 1 : -1));
          window.setTimeout(function () { ignoreCardClick = false; }, 450);
        }
      }, { passive: true });

      stage.addEventListener('pointercancel', function () {
        pointerStart = null;
      }, { passive: true });

      carousel.appendChild(stage);

      if (cards.length > 1) {
        const controls = document.createElement('div');
        controls.className = 'project-carousel__controls';

        const previous = document.createElement('button');
        previous.type = 'button';
        previous.className = 'project-carousel__arrow';
        previous.setAttribute('aria-label', 'Previous image');
        previous.textContent = '←';
        previous.addEventListener('click', function () { render(activeIndex - 1); });

        counter = document.createElement('span');
        counter.className = 'project-carousel__counter';
        counter.setAttribute('aria-live', 'polite');
        counter.setAttribute('aria-atomic', 'true');

        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'project-carousel__arrow';
        next.setAttribute('aria-label', 'Next image');
        next.textContent = '→';
        next.addEventListener('click', function () { render(activeIndex + 1); });

        controls.append(previous, counter, next);
        carousel.appendChild(controls);
      }

      render(0);
      return carousel;
    }

    function renderCaseStudy(projectId) {
      const idx = projectOrder.indexOf(projectId);
      if (idx === -1) return false;

      const data = extractProjectData(projectElements[idx]);
      const prevIdx = (idx - 1 + projectOrder.length) % projectOrder.length;
      const nextIdx = (idx + 1) % projectOrder.length;
      const prevData = extractProjectData(projectElements[prevIdx]);
      const nextData = extractProjectData(projectElements[nextIdx]);

      pauseAllVideosInDOM();

      if (categoryEl) categoryEl.textContent = data.category;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.description;

      if (extLinkEl) {
        extLinkEl.setAttribute('href', data.extHref);
        extLinkEl.textContent = 'View on ' + data.extLabel + ' ↗';
      }

      if (galleryEl) {
        galleryEl.replaceChildren();

        if (data.video && data.video.src) {
          const figure = document.createElement('figure');
          figure.className = 'case-study__figure case-study__figure--reel';

          const videoEl = document.createElement('video');
          videoEl.controls = true;
          videoEl.playsInline = true;
          videoEl.preload = 'metadata';
          if (data.video.poster) videoEl.poster = data.video.poster;

          const sourceEl = document.createElement('source');
          sourceEl.src = data.video.src;
          sourceEl.type = 'video/mp4';
          videoEl.appendChild(sourceEl);
          figure.appendChild(videoEl);
          galleryEl.appendChild(figure);
        }

        if (data.images.length) {
          galleryEl.appendChild(createProjectImageCarousel(data.images, data.title, data.categoryType));
        }
      }

      if (prevLinkEl && prevTitleEl) {
        prevLinkEl.setAttribute('href', '#project/' + prevData.id);
        prevTitleEl.textContent = prevData.title;
      }

      if (nextLinkEl && nextTitleEl) {
        nextLinkEl.setAttribute('href', '#project/' + nextData.id);
        nextTitleEl.textContent = nextData.title;
      }

      mainContent.hidden = true;
      caseStudyView.hidden = false;
      caseStudyView.setAttribute('aria-hidden', 'false');

      if (slideshowManager) {
        slideshowManager.setDetailViewActive(true);
      }

      window.scrollTo(0, 0);
      return true;
    }

    function showMainPortfolio(targetHash) {
      const wasInCaseStudy = !caseStudyView.hidden;

      if (wasInCaseStudy) {
        pauseAllVideosInDOM();
        caseStudyView.hidden = true;
        caseStudyView.setAttribute('aria-hidden', 'true');
        mainContent.hidden = false;
        if (galleryEl) {
          galleryEl.innerHTML = '';
        }
        if (slideshowManager) {
          slideshowManager.setDetailViewActive(false);
        }
      }

      if (wasInCaseStudy && targetHash && targetHash.startsWith('#')) {
        const targetId = targetHash.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          requestAnimationFrame(function () {
            targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          });
        }
      }
    }

    function handleRouteChange() {
      const hash = window.location.hash || '';
      if (hash.startsWith('#project/')) {
        const projectId = hash.slice('#project/'.length);
        if (overlayController) {
          overlayController.close(false);
        }
        if (thumbnailModalController) {
          thumbnailModalController.close(false);
        }
        if (!renderCaseStudy(projectId)) {
          showMainPortfolio('#work');
        }
      } else {
        showMainPortfolio(hash);
      }
    }

    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();
  }

  /* --------------------------------------------------------------------------
     9. CONTACT FORM & FOOTER YEAR
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');

    if (!form || !statusEl) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      statusEl.classList.remove('is-error');

      if (!name || !email || !message) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Please complete your name, email, and message.';
        return;
      }

      if (!emailPattern.test(email)) {
        statusEl.classList.add('is-error');
        statusEl.textContent = 'Please enter a valid email address.';
        return;
      }

      statusEl.textContent =
        'Form validated. Live submission requires connecting a backend endpoint — please reach out directly via contact.mo.reda@gmail.com or WhatsApp.';
      form.reset();
    });
  }

  function updateFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
     INITIALIZE
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeSystem();
    initHeaderAutoHide();
    initReveal();
    initActiveNavHighlight();
    const slideshowManager = initProjectSlideshows();
    initProjectFilter(slideshowManager);
    const thumbnailModalController = initThumbnailModal();
    initVideoLightbox();
    initCaseStudyRouter(slideshowManager, null, thumbnailModalController);
    initContactForm();
    updateFooterYear();
  });
})();


