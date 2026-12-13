/**
 * main.js — Speaker Portfolio
 * Navigation · scroll effects · reveal animations · dynamic rendering
 */

(function () {
  'use strict';

  // ── Helpers ───────────────────────────────────────────────────
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const esc = (str) =>
    str ? String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;') : '';

  // ── Data ──────────────────────────────────────────────────────
  const data = window.PORTFOLIO_DATA || {
    SITE_CONFIG: {},
    TALKS: [], FEATURED_VIDEOS: [], OPEN_SOURCE: [], WORKSHOPS: [], PROJECTS: [],
  };
  const cfg = data.SITE_CONFIG || {};

  // ── Navigation ────────────────────────────────────────────────
  const header = $('#site-header');
  const toggle = $('#nav-toggle');
  const navLinks = $('#nav-links');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  toggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  $$('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Wire up dev portfolio link from config
  const devPortfolioLink = $('#nav-dev-portfolio');
  if (devPortfolioLink && cfg.devPortfolioUrl && cfg.devPortfolioUrl !== '#') {
    devPortfolioLink.href = cfg.devPortfolioUrl;
    devPortfolioLink.target = '_blank';
    devPortfolioLink.rel = 'noopener';
  }

  // Active nav highlight
  const sections = $$('section[id]');
  const navItems = $$('.nav-links a[href^="#"]');

  const activateNav = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', activateNav, { passive: true });

  // ── Reveal on scroll ──────────────────────────────────────────
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), Number(delay));
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
  );

  const observeReveal = () => {
    $$('.reveal').forEach((el) => {
      if (el.dataset.observing) return;
      el.dataset.observing = '1';
      const siblings = $$('.reveal', el.parentElement);
      el.dataset.delay = siblings.indexOf(el) * 60;
      revealObserver.observe(el);
    });
  };

  // ── Hero: banner ──────────────────────────────────────────────
  function renderHeroBanner() {
    const banner = $('#hero-banner');
    if (!banner) return;
    const src = cfg.heroBanner?.src;
    if (!src) return; // no image — keep placeholder, nav stays dark

    // Inject the image before the overlay div
    banner.innerHTML = `
      <img
        src="${esc(src)}"
        alt="${esc(cfg.heroBanner?.alt || 'Chinmayi D S speaking on stage')}"
        class="hero-banner-img"
      />
      <div class="hero-banner-overlay"></div>
    `;
    banner.classList.add('has-image');

    // Nav should be white over the dark banner photo
    header.classList.add('over-banner');

    // Remove over-banner once user scrolls past the hero
    const heroEl = $('#hero');
    const bannerObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          header.classList.remove('over-banner');
        } else {
          header.classList.add('over-banner');
        }
      },
      { threshold: 0.1 }
    );
    if (heroEl) bannerObserver.observe(heroEl);
  }

  // ── Hero: speaker reel ────────────────────────────────────────
  function renderSpeakerReel() {
    const container = $('#hero-reel-container');
    if (!container) return;

    const reel = cfg.speakerReel || {};

    // Reel disabled or not configured — show placeholder
    if (!reel.enabled) {
      container.innerHTML = `
        <div class="reel-placeholder">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
            <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
          </svg>
          <span>Speaker reel</span>
          <small>
            Add a local MP4 or YouTube video ID<br/>
            in <code>SITE_CONFIG.speakerReel</code>
          </small>
        </div>
      `;
      return;
    }

    const posterAttr = reel.poster ? `poster="${esc(reel.poster)}"` : '';
    const posterImg = reel.poster ? `<img class="reel-poster" src="${esc(reel.poster)}" alt="Speaker reel poster" />` : '';

    if (reel.type === 'youtube' && reel.youtubeId) {
      // YouTube embed — privacy-enhanced domain, no autoplay
      container.innerHTML = `
        <div class="reel-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${esc(reel.youtubeId)}?rel=0"
            title="Speaker reel"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy"
          ></iframe>
          ${posterImg}
        </div>
      `;

    } else if (reel.type === 'local' && reel.src) {
      // Local MP4 with custom play button
      container.innerHTML = `
        <div class="reel-frame" id="reel-frame">
          <video
            class="reel-video"
            id="reel-video"
            ${posterAttr}
            preload="metadata"
            playsinline
          >
            <source src="${esc(reel.src)}" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
          <button class="reel-play-btn" id="reel-play-btn" aria-label="Play speaker reel">
            <div class="reel-play-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            </div>
            <span class="reel-play-label">Watch reel</span>
          </button>
        </div>
      `;

      const video = $('#reel-video');
      const playBtn = $('#reel-play-btn');

      playBtn?.addEventListener('click', () => {
        playBtn.classList.add('hidden');
        video.play();
      });

      // Show play button again if the video ends
      video?.addEventListener('ended', () => {
        video.currentTime = 0;
        playBtn.classList.remove('hidden');
      });

    } else {
      // enabled:true but no src/id yet — show placeholder
      container.innerHTML = `
        <div class="reel-placeholder">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
            <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
          </svg>
          <span>Speaker reel</span>
          <small>Set <code>speakerReel.src</code> or <code>speakerReel.youtubeId</code><br/>in <code>data/talks.js</code></small>
        </div>
      `;
    }
  }

  // ── Render: Speaking engagements ──────────────────────────────
  function renderSpeaking() {
    const grid = $('#speaking-grid');
    if (!grid) return;

    if (!data.TALKS.length) {
      grid.innerHTML = `
        <p class="section-subheading">
          No talks added yet. Add entries to the <code>TALKS</code> array in <code>data/talks.js</code>.
        </p>`;
      return;
    }

    grid.innerHTML = data.TALKS.map((talk, i) => {

      // Photo or illustrated placeholder
      const photoSlot = talk.photo
        ? `<div class="talk-card-photo">
             <img src="${esc(talk.photo)}" alt="${esc(talk.event)}" loading="lazy" />
           </div>`
        : `<div class="talk-card-photo">
             <div class="talk-photo-placeholder">
               <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                 <rect x="3" y="3" width="18" height="18" rx="2"/>
                 <circle cx="8.5" cy="8.5" r="1.5"/>
                 <polyline points="21 15 16 10 5 21"/>
               </svg>
               <span>Event photo</span>
               <code>assets/talk-${esc(talk.id)}.jpg</code>
             </div>
           </div>`;

      const title = talk.title
        ? `<div class="talk-card-title">${esc(talk.title)}</div>`
        : `<div class="talk-card-title placeholder">Talk title coming soon</div>`;

      const meta = [
        talk.date ? `<span>📅 ${esc(talk.date)}</span>` : '',
        talk.location ? `<span>📍 ${esc(talk.location)}</span>` : '',
      ].filter(Boolean).join('');

      const tags = (talk.tags || []).map(t =>
        `<span class="tag tag-accent">${esc(t)}</span>`
      ).join('');

      const links = [
        talk.slidesUrl ? `<a href="${esc(talk.slidesUrl)}" target="_blank" rel="noopener" class="talk-link">↗ Slides</a>` : '',
        talk.youtubeId ? `<a href="https://youtube.com/watch?v=${esc(talk.youtubeId)}" target="_blank" rel="noopener" class="talk-link">▶ Watch</a>` : '',
      ].filter(Boolean).join('');

      return `
        <article class="talk-card" style="transition-delay:${i * 80}ms">
          ${photoSlot}
          <div class="talk-card-body">
            <div class="talk-card-event">${esc(talk.event)}</div>
            ${title}
            ${meta ? `<div class="talk-card-meta">${meta}</div>` : ''}
            ${tags ? `<div class="talk-card-tags">${tags}</div>` : ''}
            ${links ? `<div class="talk-card-links">${links}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    $$('.talk-card', grid).forEach(card => revealObserver.observe(card));
  }

  // ── Render: Featured videos ───────────────────────────────────
  function renderVideos() {
    const grid = $('#videos-grid');
    if (!grid) return;

    if (!data.FEATURED_VIDEOS.length) {
      grid.innerHTML = `<p style="color:rgba(255,255,255,0.4)">No videos added yet.</p>`;
      return;
    }

    grid.innerHTML = data.FEATURED_VIDEOS.map((video, i) => {

      // Optional custom thumbnail overlay
      const thumbEl = video.thumbnail
        ? `<img class="video-thumbnail" src="${esc(video.thumbnail)}" alt="${esc(video.title || 'Talk thumbnail')}" loading="lazy" />`
        : '';

      const title = video.title
        ? `<div class="video-title">${esc(video.title)}</div>`
        : `<div class="video-title placeholder">Talk title — add to data/talks.js</div>`;

      const event = video.event
        ? `<div class="video-event">${esc(video.event)}${video.date ? ' · ' + esc(video.date) : ''}</div>`
        : `<div class="video-event placeholder">Event name — add to data/talks.js</div>`;

      const description = video.description
        ? `<div class="video-description">${esc(video.description)}</div>`
        : '';

      return `
        <div class="video-card" style="transition-delay:${i * 100}ms">
          <div class="video-embed">
            <iframe
              src="https://www.youtube.com/embed/${esc(video.youtubeId)}"
              title="${esc(video.title || 'Featured talk')}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
              loading="lazy"
            ></iframe>
            ${thumbEl}
          </div>
          ${title}
          ${event}
          ${description}
        </div>
      `;
    }).join('');

    $$('.video-card', grid).forEach(card => revealObserver.observe(card));
  }

  // ── Render: Open Source ───────────────────────────────────────
  function renderOpenSource() {
    const container = $('#oss-cards');
    if (!container) return;

    if (!data.OPEN_SOURCE.length) {
      container.innerHTML = `<p class="section-subheading">Add entries to <code>OPEN_SOURCE</code> in <code>data/talks.js</code>.</p>`;
      return;
    }

    container.innerHTML = data.OPEN_SOURCE.map((item, i) => {
      const description = item.description
        ? `<p class="oss-description">${esc(item.description)}</p>`
        : `<p class="oss-description placeholder">Project description coming soon. Add it to <code>data/talks.js</code>.</p>`;

      const tags = (item.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');

      const link = item.projectUrl
        ? `<a href="${esc(item.projectUrl)}" target="_blank" rel="noopener" class="talk-link" style="margin-top:0.75rem">↗ View project</a>`
        : '';

      return `
        <div class="oss-card" style="transition-delay:${i * 120}ms">
          <div class="oss-program">${esc(item.program)}</div>
          <div class="oss-org">${esc(item.organization)}</div>
          <div class="oss-role">${esc(item.role)} · ${esc(item.year)}</div>
          ${description}
          <div class="oss-tags">${tags}</div>
          ${link}
        </div>
      `;
    }).join('');

    $$('.oss-card', container).forEach(card => revealObserver.observe(card));
  }

  // ── Render: Workshops ─────────────────────────────────────────
  const WORKSHOP_ICONS = { mentorship: '🤝', judging: '⚖️', workshop: '🛠️', default: '🎓' };

  function renderWorkshops() {
    const list = $('#workshops-list');
    if (!list) return;

    if (!data.WORKSHOPS.length) {
      list.innerHTML = `<p class="section-subheading">Add entries to <code>WORKSHOPS</code> in <code>data/talks.js</code>.</p>`;
      return;
    }

    list.innerHTML = data.WORKSHOPS.map((item, i) => {
      const icon = WORKSHOP_ICONS[item.type] || WORKSHOP_ICONS.default;

      const description = item.description
        ? `<p class="workshop-description">${esc(item.description)}</p>`
        : `<p class="workshop-description placeholder">Description coming soon.</p>`;

      const tags = (item.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
      const date = item.date ? `<span class="workshop-date">${esc(item.date)}</span>` : '<span></span>';
      const photoEl = item.photo
        ? `<div class="workshop-photo"><img src="${esc(item.photo)}" alt="${esc(item.title)}" loading="lazy" /></div>`
        : `<div class="workshop-icon">${icon}</div>`;

      return `
        <div class="workshop-item" style="transition-delay:${i * 80}ms">
          ${photoEl}
          <div>
            <div class="workshop-title">${esc(item.title)}</div>
            ${description}
            ${tags ? `<div class="workshop-tags">${tags}</div>` : ''}
          </div>
          ${date}
        </div>
      `;
    }).join('');

    $$('.workshop-item', list).forEach(item => revealObserver.observe(item));
  }

  // ── Render: Projects ──────────────────────────────────────────
  function renderProjects() {
    const grid = $('#projects-grid');
    if (!grid) return;
    if (!data.PROJECTS.length) return; // placeholder already in HTML

    grid.innerHTML = data.PROJECTS.map((proj, i) => {
      const tags = (proj.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('');
      return `
        <a href="${esc(proj.url || '#')}" target="_blank" rel="noopener"
           class="project-card" style="transition-delay:${i * 80}ms">
          <div class="project-title">${esc(proj.title)}</div>
          <div class="project-description">${esc(proj.description)}</div>
          ${tags ? `<div class="project-tags">${tags}</div>` : ''}
        </a>
      `;
    }).join('');

    $$('.project-card', grid).forEach(card => revealObserver.observe(card));
  }

  // ── Init ──────────────────────────────────────────────────────
  function init() {
    renderHeroBanner();
    renderSpeakerReel();
    renderSpeaking();
    renderVideos();
    renderOpenSource();
    renderProjects();
    observeReveal();
    activateNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
