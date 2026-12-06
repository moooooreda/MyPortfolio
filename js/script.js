/* ============================================================================
   MOHAMED REDA — BLACK & WHITE EDITORIAL PORTFOLIO SCRIPT
   1. Three-theme system (White Editorial, Dark Editorial, Pure Black)
   2. Fullscreen navigation overlay
   3. Hero & scroll reveal animations
   4. Active header section highlight
   5. Automatic per-project image slideshows
   6. Category filtering across Social Media, Thumbnails & Reels
   7. 16:9 Thumbnail detailed preview modal
   8. Hash-routed project case study detail view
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
    eskava: {
      client: 'Eskava Specialty Coffee',
      role: 'Graphic Designer',
      format: 'Social Media Campaign · 3:4 Portrait · 5 Slides',
      description:
        'A five-part visual storytelling campaign for Eskava specialty coffee, pairing Arabic editorial typography and wildlife-inspired narratives with product craftsmanship.',
    },
    ishbilia: {
      client: 'Ishbilia',
      role: 'Graphic Designer',
      format: 'Social Media Series · 3:4 Portrait · 4 Slides',
      description:
        'A cohesive four-post social media series structured around clear visual hierarchy, balanced Arabic typography, and consistent brand direction.',
    },
    'aqrablak-02': {
      client: 'Aqrablak',
      role: 'Graphic Designer (In-House)',
      format: 'Social Media Campaign · 3:4 Portrait · 5 Slides',
      description:
        'Five-slide social media campaign created as part of ongoing graphic design production at Aqrablak, built on a structured layout grid and clear messaging.',
    },
    'aqrablak-03': {
      client: 'Aqrablak',
      role: 'Graphic Designer (In-House)',
      format: 'Social Media Series · 3:4 Portrait · 3 Slides',
      description:
        'Three-part announcement and campaign visual set produced at Aqrablak, optimized for mobile feed readability and consistent brand identity.',
    },
    'eid-campaign': {
      client: 'Seasonal Campaign',
      role: 'Graphic Designer',
      format: 'Social Media Series · 3:4 Portrait · 4 Slides',
      description:
        'Four-part Eid visual campaign balancing expressive Arabic typography, warm seasonal atmosphere, and disciplined layout composition.',
    },
    zamzam: {
      client: 'Zamzam',
      role: 'Graphic Designer',
      format: 'Social Media Series · 3:4 Portrait · 2 Slides',
      description:
        'Two-part social media design pair built around focused visual hierarchy and direct product communication.',
    },
    'aqrablak-01': {
      client: 'Aqrablak',
      role: 'Graphic Designer (In-House)',
      format: 'Key Visual · 3:4 Portrait',
      description:
        'Standalone campaign key visual produced at Aqrablak for social platforms, centered on clean typographic structure and immediate visual clarity.',
    },
    mgm3: {
      client: 'Mgm3',
      role: 'Graphic Designer',
      format: 'Social Media Visual · 3:4 Portrait',
      description:
        'Focused single-frame social media visual combining structured layout alignment with high-contrast composition.',
    },
    'thumbnail-01': {
      client: 'YouTube Channel Visual',
      role: 'Graphic Designer',
      format: 'Thumbnail Design · 16:9 Landscape',
      description:
        'High-contrast 16:9 YouTube thumbnail combining monochrome portrait isolation, bold Arabic typography, and focal accent hierarchy for immediate feed readability.',
    },
    'thumbnail-02': {
      client: 'YouTube Channel Visual',
      role: 'Graphic Designer',
      format: 'Thumbnail Design · 16:9 Landscape',
      description:
        'Cinematic 16:9 chess-themed thumbnail pairing dramatic shadow framing, crisp serif display typography, and centered focal depth.',
    },
    'commercial-ad': {
      client: 'Commercial Production',
      role: 'Video Editor & Motion Designer',
      format: 'Vertical Reel · 9:16 MP4',
      description:
        'Fast-paced 9:16 commercial reel crafted around rhythmic cuts, sound design, and crisp motion accents tailored for vertical feeds.',
    },
    'hasad-reel': {
      client: 'Hasad',
      role: 'Video Editor',
      format: 'Vertical Reel · 9:16 MP4',
      description:
        'Dynamic 9:16 vertical edit produced in Premiere Pro and After Effects, focusing on pacing, storytelling flow, and clean visual transitions.',
    },
    'real-estate-reel': {
      client: 'Real Estate Showcase',
      role: 'Video Editor',
      format: 'Promotional Reel · 9:16 MP4',
      description:
        'Short-form 9:16 promotional real estate reel emphasizing spatial flow, rhythmic pacing, and visual clarity for mobile viewing.',
    },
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
     2. FULLSCREEN NAVIGATION OVERLAY
     -------------------------------------------------------------------------- */
  function initNavOverlay() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const navOverlay = document.getElementById('navOverlay');

    if (!menuToggle || !menuClose || !navOverlay) return null;

    const overlayLinks = navOverlay.querySelectorAll('[data-overlay-link]');
    let closeTimer = null;

    function openMenu() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      navOverlay.hidden = false;
      navOverlay.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';

      requestAnimationFrame(function () {
        navOverlay.classList.add('is-open');
        menuClose.focus();
      });
    }

    function closeMenu(restoreFocus) {
      if (navOverlay.hidden && !navOverlay.classList.contains('is-open')) return;

      navOverlay.classList.remove('is-open');
      navOverlay.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';

      closeTimer = setTimeout(function () {
        if (!navOverlay.classList.contains('is-open')) {
          navOverlay.hidden = true;
        }
      }, 380);

      if (restoreFocus) {
        menuToggle.focus();
      }
    }

    menuToggle.addEventListener('click', openMenu);
    menuClose.addEventListener('click', function () {
      closeMenu(true);
    });

    overlayLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navOverlay.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    return { close: closeMenu };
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
    const targets = document.querySelectorAll('main section[id], #thumbnails');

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
        refreshAll: function () {},
        setDetailViewActive: function () {},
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
    const roleEl = document.getElementById('caseStudyRole');
    const clientEl = document.getElementById('caseStudyClient');
    const formatEl = document.getElementById('caseStudyFormat');
    const extLinkEl = document.getElementById('caseStudyExtLink');
    const indexEl = document.getElementById('caseStudyIndex');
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
        role: details.role || 'Graphic Designer',
        client: details.client || 'Selected Work',
        format: details.format || (categoryNode ? categoryNode.textContent.trim() : ''),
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
        if (!vid.paused) {
          vid.pause();
        }
      });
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

      if (indexEl) {
        indexEl.textContent = formatTwoDigits(idx + 1) + ' / ' + formatTwoDigits(projectOrder.length);
      }
      if (categoryEl) categoryEl.textContent = data.category;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.description;
      if (roleEl) roleEl.textContent = data.role;
      if (clientEl) clientEl.textContent = data.client;
      if (formatEl) formatEl.textContent = data.format;

      if (extLinkEl) {
        extLinkEl.setAttribute('href', data.extHref);
        extLinkEl.textContent = 'View on ' + data.extLabel + ' ↗';
      }

      if (galleryEl) {
        galleryEl.innerHTML = '';

        if (data.video && data.video.src) {
          const figure = document.createElement('figure');
          figure.className = 'case-study__figure case-study__figure--reel';
          const videoEl = document.createElement('video');
          videoEl.controls = true;
          videoEl.playsInline = true;
          videoEl.preload = 'metadata';
          if (data.video.poster) {
            videoEl.poster = data.video.poster;
          }
          const sourceEl = document.createElement('source');
          sourceEl.src = data.video.src;
          sourceEl.type = 'video/mp4';
          videoEl.appendChild(sourceEl);
          figure.appendChild(videoEl);
          galleryEl.appendChild(figure);
        }

        data.images.forEach(function (imgData) {
          const figure = document.createElement('figure');
          figure.className =
            data.categoryType === 'thumbnails'
              ? 'case-study__figure case-study__figure--thumbnail'
              : 'case-study__figure';
          const imgEl = document.createElement('img');
          imgEl.src = imgData.src;
          imgEl.alt = imgData.alt || data.title;
          imgEl.loading = 'lazy';
          imgEl.decoding = 'async';
          figure.appendChild(imgEl);
          galleryEl.appendChild(figure);
        });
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
    const overlayController = initNavOverlay();
    initReveal();
    initActiveNavHighlight();
    const slideshowManager = initProjectSlideshows();
    initProjectFilter(slideshowManager);
    const thumbnailModalController = initThumbnailModal();
    initCaseStudyRouter(slideshowManager, overlayController, thumbnailModalController);
    initContactForm();
    updateFooterYear();
  });
})();
