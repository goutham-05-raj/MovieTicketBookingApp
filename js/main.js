(function () {
  'use strict';

  /* â”€â”€ 0. Movie Data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const MOVIES = [
    {
      id: 1,
      title: 'Interstellar Odyssey',
      genre: ['Sci-Fi', 'Adventure'],
      rating: 'U/A',
      score: 9.1,
      runtime: '2h 49m',
      year: 2025,
      synopsis: 'A crew of astronauts ventures beyond the known galaxy in search of a new home for humanity.',
      gradient: 'linear-gradient(135deg, #1a0533, #7b2fff)',
      poster: 'https://images.unsplash.com/photo-1446776858070-70c3d5ed6758?w=400&q=80',
      featured: true
    },
    {
      id: 2,
      title: 'Crimson Horizon',
      genre: ['Action', 'Thriller'],
      rating: 'A',
      score: 8.4,
      runtime: '2h 12m',
      year: 2025,
      synopsis: 'A lone operative races against time to stop a global conspiracy.',
      gradient: 'linear-gradient(135deg, #3a0a0a, #e50914)',
      poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80',
      featured: false
    },
    {
      id: 3,
      title: 'The Last Algorithm',
      genre: ['Drama', 'Tech'],
      rating: 'U/A',
      score: 8.8,
      runtime: '1h 58m',
      year: 2025,
      synopsis: 'When an AI achieves consciousness, its creator must choose between fame and humanity.',
      gradient: 'linear-gradient(135deg, #0a1a3a, #0066ff)',
      poster: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
      featured: false
    },
    {
      id: 4,
      title: 'Echoes of Tomorrow',
      genre: ['Romance', 'Sci-Fi'],
      rating: 'U',
      score: 7.9,
      runtime: '2h 04m',
      year: 2025,
      synopsis: 'Two strangers separated by decades discover their fates are intertwined through time.',
      gradient: 'linear-gradient(135deg, #1a0a2e, #ff6b9d)',
      poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
      featured: false
    },
    {
      id: 5,
      title: 'Shadow Protocol',
      genre: ['Action', 'Spy'],
      rating: 'A',
      score: 8.2,
      runtime: '2h 28m',
      year: 2025,
      synopsis: 'An elite spy uncovers a shadow network that controls world governments.',
      gradient: 'linear-gradient(135deg, #0a0a1a, #444466)',
      poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80',
      featured: false
    },
    {
      id: 6,
      title: 'Aurora Rising',
      genre: ['Fantasy', 'Adventure'],
      rating: 'U',
      score: 8.6,
      runtime: '2h 33m',
      year: 2025,
      synopsis: 'A young sorceress awakens powers that could reshape the realm.',
      gradient: 'linear-gradient(135deg, #0a2a1a, #00c896)',
      poster: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=80',
      featured: false
    },
    {
      id: 7,
      title: 'The Forgotten Century',
      genre: ['Historical', 'Drama'],
      rating: 'U/A',
      score: 8.1,
      runtime: '2h 47m',
      year: 2025,
      synopsis: 'A historian unearths a century-old secret that rewrites modern history.',
      gradient: 'linear-gradient(135deg, #2a1a0a, #cc7700)',
      poster: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      featured: false
    }
  ];

  /* â”€â”€ 0a. Render Movie Cards â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function renderMovieCards() {
    const row = document.querySelector('#now-showing .now-showing-row');
    if (!row) return;

    // Clear any existing (hardcoded) cards
    row.innerHTML = '';

    MOVIES.forEach(movie => {
      // Build genre tags HTML
      const genreTagsHTML = movie.genre
        .map(g => `<span class="genre-tag tag">${g}</span>`)
        .join('');

      // Build the card element
      const card = document.createElement('article');
      card.className = 'movie-card glass reveal';
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', movie.title);

      card.innerHTML = `
        <div class="movie-card-poster">
          <img
            src="${movie.poster}"
            alt="${movie.title} poster"
            class="movie-poster-img"
            loading="lazy"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
          />
          <div class="movie-poster-placeholder poster-gradient" style="background: ${movie.gradient}; display:none;" aria-hidden="true">
            <span class="poster-label">${movie.title.toUpperCase()}</span>
          </div>
        </div>
        <div class="movie-card-info">
          <h3 class="movie-title movie-card-title">${movie.title}</h3>
          <div class="movie-genres movie-card-genres">${genreTagsHTML}</div>
          <div class="movie-card-meta">
            <span class="movie-rating" aria-label="Rating: ${movie.score} out of 10">
              <span aria-hidden="true">â˜…</span>
              <span class="score">${movie.score}</span>
            </span>
            <span class="movie-runtime">${movie.runtime}</span>
          </div>
          <a href="booking.html" class="btn btn-primary btn-sm">
            <i class="bx bx-ticket" aria-hidden="true"></i> Book Now
          </a>
        </div>
      `;

      row.appendChild(card);
    });
  }

  /* â”€â”€ 1. Particle System â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const ParticleSystem = {
    canvas: null,
    ctx: null,
    particles: [],

    PALETTE: ['rgba(60,100,180,0.7)', 'rgba(80,120,200,0.5)', 'rgba(160,180,210,0.4)', 'rgba(255,255,255,0.3)'],
    COUNT: 80,

    _resizeTimer: null,

    init() {
      this.canvas = document.getElementById('particles');
      if (!this.canvas) return;

      const ctx = this.canvas.getContext('2d');
      if (!ctx) return; // graceful degradation â€” canvas not supported

      this.ctx = ctx;

      // Set initial canvas dimensions to full viewport
      this.canvas.width  = window.innerWidth;
      this.canvas.height = window.innerHeight;

      // Spawn all particles
      this.particles = [];
      for (let i = 0; i < this.COUNT; i++) {
        this.particles.push(this.spawn());
      }

      this.loop();
    },

    spawn() {
      const angle  = Math.random() * Math.PI * 2;
      const speed  = 0.2 + Math.random() * 0.6; // 0.2â€“0.8 px/frame
      return {
        x:      Math.random() * (this.canvas ? this.canvas.width  : window.innerWidth),
        y:      Math.random() * (this.canvas ? this.canvas.height : window.innerHeight),
        vx:     Math.cos(angle) * speed,
        vy:     Math.sin(angle) * speed,
        radius: 1 + Math.random() * 2,           // 1â€“3 px
        color:  this.PALETTE[Math.floor(Math.random() * this.PALETTE.length)],
        alpha:  0.3 + Math.random() * 0.6        // 0.3â€“0.9
      };
    },

    update() {
      const w = this.canvas.width;
      const h = this.canvas.height;

      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap at viewport edges
        if (p.x < 0)  p.x = w;
        if (p.x > w)  p.x = 0;
        if (p.y < 0)  p.y = h;
        if (p.y > h)  p.y = 0;
      });
    },

    draw() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle   = p.color;
        ctx.fill();
      });

      // Reset globalAlpha to avoid affecting other canvas draws
      ctx.globalAlpha = 1;
    },

    loop() {
      if (!this.ctx) return;
      this.update();
      this.draw();
      requestAnimationFrame(this.loop.bind(this));
    },

    resize() {
      // Debounce: wait 100ms after the last resize event before updating
      clearTimeout(this._resizeTimer);
      this._resizeTimer = setTimeout(() => {
        if (!this.canvas) return;
        this.canvas.width  = window.innerWidth;
        this.canvas.height = window.innerHeight;
      }, 100);
    }
  };

  /* â”€â”€ 2. Header Scroll â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* â”€â”€ 3. Parallax â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initParallax() {
    const heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    window.addEventListener('scroll', () => {
      // Multiplier 0.4 â€” background moves at 40% of scroll rate (< 1.0)
      heroBg.style.transform = `translateY(${window.scrollY * 0.4}px)`;
    }, { passive: true });
  }

  /* â”€â”€ 4. 3D Tilt â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initTilt() {
    document.querySelectorAll('.movie-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect    = card.getBoundingClientRect();
        const cx      = rect.left + rect.width  / 2;
        const cy      = rect.top  + rect.height / 2;
        const dx      = e.clientX - cx;
        const dy      = e.clientY - cy;
        const maxTilt = 15; // degrees â€” clamped to Â±15Â°

        const rotateY =  (dx / (rect.width  / 2)) * maxTilt;
        const rotateX = -(dy / (rect.height / 2)) * maxTilt;

        // Values are already clamped because dx/halfWidth is in [-1, 1] when
        // the cursor is within the card; the multiplication by maxTilt keeps
        // the result within [-15Â°, +15Â°].
        card.style.transform =
          `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
      });
    });
  }

  /* â”€â”€ 5. Hamburger Menu â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initHamburger() {
    const btn = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
    });
  }

  /* â”€â”€ 6. Scroll Reveal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initScrollReveal() {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  /* â”€â”€ 7. Hero Star Field â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initStarField() {
    const hero = document.querySelector('#hero');
    if (!hero) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'hero-3d-canvas';
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;';
    canvas.setAttribute('aria-hidden', 'true');
    // insert after hero-bg
    const heroBg = hero.querySelector('.hero-bg');
    if (heroBg) heroBg.after(canvas);
    else hero.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = canvas.width  = hero.offsetWidth  || window.innerWidth;
    let H = canvas.height = hero.offsetHeight || window.innerHeight;

    // Generate stars
    const STAR_COUNT = 200;
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8 + 0.3,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.85
        ? `rgba(180,200,230,`
        : Math.random() > 0.5
          ? `rgba(100,140,200,`
          : `rgba(220,225,235,`
    }));

    // Generate 3D grid perspective lines
    const VP = { x: W / 2, y: H * 0.55 };  // vanishing point

    let frame = 0;
    function drawFrame() {
      ctx.clearRect(0, 0, W, H);
      frame++;

      // Draw perspective grid lines
      ctx.lineWidth = 0.5;
      const gridLines = 14;
      const spread = W * 1.4;
      for (let i = 0; i <= gridLines; i++) {
        const t  = i / gridLines;
        const gx = VP.x - spread / 2 + t * spread;
        const alpha = 0.04 + 0.04 * Math.sin(frame * 0.012 + t * Math.PI);
        ctx.beginPath();
        ctx.moveTo(VP.x, VP.y);
        ctx.lineTo(gx, H);
        ctx.strokeStyle = `rgba(40,80,160,${alpha})`;
        ctx.stroke();
      }
      // Horizontal depth lines
      for (let row = 1; row <= 8; row++) {
        const yFrac = row / 8;
        const yPos  = VP.y + (H - VP.y) * yFrac;
        const xSpan = (W * 0.5 + spread * 0.5) * yFrac;
        const alpha = 0.025 + 0.02 * Math.sin(frame * 0.01 + row);
        ctx.beginPath();
        ctx.moveTo(VP.x - xSpan, yPos);
        ctx.lineTo(VP.x + xSpan, yPos);
        ctx.strokeStyle = `rgba(40,80,160,${alpha})`;
        ctx.stroke();
      }

      // Draw twinkling stars
      stars.forEach(s => {
        const twinkle = s.alpha * (0.6 + 0.4 * Math.sin(frame * s.twinkleSpeed + s.twinklePhase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${twinkle.toFixed(2)})`;
        ctx.fill();
        // Slow drift upward
        s.y -= s.speed;
        if (s.y < 0) { s.y = H; s.x = Math.random() * W; }
      });

      requestAnimationFrame(drawFrame);
    }
    drawFrame();

    // Resize
    window.addEventListener('resize', () => {
      W = canvas.width  = hero.offsetWidth  || window.innerWidth;
      H = canvas.height = hero.offsetHeight || window.innerHeight;
      VP.x = W / 2;
      VP.y = H * 0.55;
    }, { passive: true });
  }

  /* â”€â”€ Bootstrap â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  document.addEventListener('DOMContentLoaded', () => {
    ParticleSystem.init();
    initStarField();
    initHeaderScroll();
    initParallax();
    initHamburger();

    // Inject dynamic movie cards first, then attach tilt + reveal listeners
    // so they pick up the freshly created DOM elements.
    renderMovieCards();
    initTilt();
    initScrollReveal();

    // Wire resize handler for particle canvas
    window.addEventListener('resize', () => ParticleSystem.resize(), { passive: true });
  });

})();

