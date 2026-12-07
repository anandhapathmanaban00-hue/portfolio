(() => {
  'use strict';

  const PROJECTS = {
    'skull-waterfall': {
      type: 'image',
      title: 'Skull Waterfall — Surreal Matte Composite',
      category: 'Photo Manipulation • Photoshop',
      year: '2026',
      media: 'assets/works/skull-waterfall-manipulation.jpg',
      alt: 'Skull waterfall surreal matte photo manipulation',
      summary:
        'Multi-layer fantasy matte painting combining rock cliff textures, cascading waterfalls, water reflections, and atmospheric jungle depth in Adobe Photoshop.',
      role: 'Photo Manipulator',
      tools: 'Adobe Photoshop (Compositing & Color Match)',
      deliverables: 'High-Resolution Digital Artwork'
    },
    'shine-parlor': {
      type: 'video',
      title: 'Shine Parlor — Commercial Promo Edit',
      category: 'Video Editing • Premiere Pro',
      year: '2026',
      media: 'assets/videos/shine-parlor-commercial.mp4',
      alt: 'Shine Parlor commercial promo video edit',
      summary:
        'Fast-paced commercial salon edit crafted in Adobe Premiere Pro featuring rhythmic scene cuts, clean color balance, and brand-focused pacing.',
      role: 'Video Editor',
      tools: 'Adobe Premiere Pro',
      deliverables: 'Promotional Commercial Edit (MP4)'
    },
    'uchiha-poster': {
      type: 'image',
      title: 'Crimson Moon — Poster Illustration',
      category: 'Graphic Design • Poster Art',
      year: '2026',
      media: 'assets/works/uchiha-crimson-poster.png',
      alt: 'Uchiha crimson night poster illustration',
      summary:
        'Dramatic dark crimson key visual pairing layered character silhouettes with glowing atmospheric embers and bold contrast.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop',
      deliverables: 'Digital Art Poster'
    },
    'camera-lens': {
      type: 'image',
      title: 'Through The Lens — Conceptual Composite',
      category: 'Photo Manipulation • Photoshop',
      year: '2026',
      media: 'assets/works/camera-lens-manipulation.png',
      alt: 'Camera lens railway sunset surreal photo manipulation',
      summary:
        'Conceptual double-exposure manipulation blending autumn railway perspective, studio smoke layers, and warm sunset tones inside a DSLR lens frame.',
      role: 'Photo Manipulator',
      tools: 'Adobe Photoshop',
      deliverables: 'Conceptual Composite Poster'
    },
    'mt-bike': {
      type: 'video',
      title: 'MT Bike — Dynamic Action Reel',
      category: 'Video Editing • Masking & Speed Ramp',
      year: '2026',
      media: 'assets/videos/mt-bike-edit.mp4',
      alt: 'MT Bike action video edit',
      summary:
        'High-energy motorcycle montage utilizing Premiere Pro masking workflows, beat-synced speed ramps, and kinetic visual transitions.',
      role: 'Video Editor',
      tools: 'Adobe Premiere Pro (Masks & Speed Ramping)',
      deliverables: 'Final Action Reel (MP4)'
    },
    'penguin-menu': {
      type: 'image',
      title: 'Hotel Penguin Express — Restaurant Menu',
      category: 'Graphic Design • Menu Layout',
      year: '2026',
      media: 'assets/works/penguin-hotel-menu.jpg',
      alt: 'Hotel Penguin Express dark commercial restaurant menu design',
      summary:
        'Commercial multi-cuisine menu layout designed on a deep obsidian canvas with high-contrast yellow brush headers, food cutouts, and catering callouts.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop, Adobe Illustrator',
      deliverables: 'Print Menu & Catering Poster'
    },
    'color-grade': {
      type: 'image',
      title: 'Portrait Color Grading — Split Study',
      category: 'Color Grading • Photoshop',
      year: '2026',
      media: 'assets/works/color-grading-split.jpg',
      alt: 'Before and after portrait color grading split comparison',
      summary:
        'Before-and-after color look-development study shifting warm daylight tones into a stylized crimson-and-violet cinematic palette.',
      role: 'Retoucher & Colorist',
      tools: 'Adobe Photoshop (Camera Raw & Curves)',
      deliverables: 'Color Grading Comparison'
    },
    'digital-marketing': {
      type: 'video',
      title: 'Digital Marketing — AI Course Reel',
      category: 'Video Editing • Promo Motion',
      year: '2026',
      media: 'assets/videos/digital-marketing-reel.mp4',
      alt: 'Adoro Digital Marketing AI course promotional video',
      summary:
        'Promotional reel blending voiceover pacing, kinetic graphic callouts, and social-ready hooks for Adoro Multimedia.',
      role: 'Video Editor & Motion Designer',
      tools: 'Adobe Premiere Pro, After Effects',
      deliverables: 'Social Promo Video (MP4)'
    },
    'adoro-master': {
      type: 'image',
      title: 'Adoro — Master in Multimedia Engineering',
      category: 'Graphic Design • Campaign Poster',
      year: '2026',
      media: 'assets/works/adoro-master-poster.jpg',
      alt: 'Adoro Multimedia Master in Multimedia Engineering course poster',
      summary:
        'Structured 3x3 modular grid poster combining custom line icons, character art, and clear course hierarchy for Adoro Multimedia.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop, Adobe Illustrator',
      deliverables: 'Print & Digital Promotional Poster'
    },
    'adoro-admissions': {
      type: 'image',
      title: 'Adoro — Admissions Open 2026',
      category: 'Graphic Design • Campaign Poster',
      year: '2026',
      media: 'assets/works/adoro-admissions-2026.jpg',
      alt: 'Adoro Multimedia Admissions Open 2026 crimson designer poster',
      summary:
        'Dark crimson and gold institute campaign creative pairing studio portrait lighting, drawing tablet workflow, and floating Adobe Creative Cloud tool icons.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop, Adobe Illustrator',
      deliverables: 'Social & Print Admission Campaign'
    },
    'veera-adoro': {
      type: 'video',
      title: 'Veera Veera — Adoro Promo Reel',
      category: 'Video Editing • Premiere Pro',
      year: '2026',
      media: 'assets/videos/veera-adoro-reel.mp4',
      alt: 'Veera Veera Adoro promotional video edit',
      summary:
        'High-energy promotional video edit cut in Adobe Premiere Pro with tight beat-synced transitions, kinetic pacing, and bold visual rhythm.',
      role: 'Video Editor',
      tools: 'Adobe Premiere Pro',
      deliverables: 'Promotional Video Reel (MP4)'
    },
    'video-editing-promo': {
      type: 'video',
      title: 'Video Editing Course — AI Promo Reel',
      category: 'Video Editing • Promo Motion',
      year: '2026',
      media: 'assets/videos/video-editing-promo.mp4',
      alt: 'Adoro Video Editing Course AI promotional reel',
      summary:
        'AI-integrated course promotional reel combining voiceover pacing, visual callouts, and sharp editing transitions for Adoro Multimedia.',
      role: 'Video Editor & Motion Designer',
      tools: 'Adobe Premiere Pro, After Effects',
      deliverables: 'Course Promo Video (MP4)'
    },
    'adoro-workshop': {
      type: 'image',
      title: 'Career Launch Workshop Poster',
      category: 'Graphic Design • Event Flyer',
      year: '2026',
      media: 'assets/works/adoro-workshop-poster.png',
      alt: 'Adoro Multimedia Special Career Launch Workshop poster',
      summary:
        'Editorial workshop flyer balancing warm off-white negative space with bold crimson focal framing, tool icons, pricing highlight, and Coimbatore venue details.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop, Adobe Illustrator',
      deliverables: 'Event Poster & Registration Creative'
    },
    'star-health': {
      type: 'image',
      title: 'Star Health Insurance — Bilingual Flyer',
      category: 'Graphic Design • Tamil Client Poster',
      year: '2026',
      media: 'assets/works/star-health-poster.jpg',
      alt: 'Star Health Insurance bilingual Tamil client promotional flyer',
      summary:
        'Clean bilingual Tamil client flyer for Star Health Insurance organizing 5 key coverage benefits, family shield centerpiece, and advisor contact card.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop',
      deliverables: 'Print & WhatsApp Client Flyer'
    },
    'adoro-beginner': {
      type: 'image',
      title: 'Beginner Graphic Designing Poster',
      category: 'Graphic Design • Social & Print',
      year: '2026',
      media: 'assets/works/adoro-beginner-poster.png',
      alt: 'Adoro Multimedia Beginner Graphic Designing course poster',
      summary:
        'Crimson grid poster featuring Adobe tool icons, diagonal promotional ribbons, and 3D character focal framing.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop, Adobe Illustrator',
      deliverables: 'Course Promotional Poster'
    },
    'lic-poster': {
      type: 'image',
      title: 'LIC Freedom Insurance — Bilingual Flyer',
      category: 'Graphic Design • Tamil & English',
      year: '2026',
      media: 'assets/works/lic-freedom-poster.jpg',
      alt: 'LIC Freedom Insurance bilingual Tamil and English promotional poster',
      summary:
        'Bilingual Tamil and English marketing flyer designed in Photoshop with 3-pillar insurance highlights and client contact footer.',
      role: 'Graphic Designer',
      tools: 'Adobe Photoshop',
      deliverables: 'Print & WhatsApp Flyer'
    }
  };

  const REELS = [
    { label: 'REEL 01 // VEERA VEERA — ADORO PROMO', src: 'assets/videos/veera-adoro-reel.mp4' },
    { label: 'REEL 02 // VIDEO EDITING COURSE — AI PROMO', src: 'assets/videos/video-editing-promo.mp4' },
    { label: 'REEL 03 // SHINE PARLOR — COMMERCIAL EDIT', src: 'assets/videos/shine-parlor-commercial.mp4' },
    { label: 'REEL 04 // MT BIKE — MASKING & SPEED RAMP', src: 'assets/videos/mt-bike-edit.mp4' },
    { label: 'REEL 05 // DIGITAL MARKETING — COURSE PROMO', src: 'assets/videos/digital-marketing-reel.mp4' }
  ];

  const PROCESS_DATA = [
    {
      code: 'STEP 01 // DIRECTION',
      title: 'Concept & Visual Direction',
      desc: 'Every project begins with sharp visual hierarchy—mapping out focal points, typography contrast, and emotional tone before opening Photoshop, Illustrator, or Premiere Pro.',
      tags: ['Moodboards', 'Grid Systems', 'Color Theory']
    },
    {
      code: 'STEP 02 // DESIGN',
      title: 'Graphic Design & Compositing',
      desc: 'Crafting bold campaign posters, restaurant menus, bilingual Tamil/English flyers, layered Illustrator vector portraits, and surreal multi-layer Photoshop composites.',
      tags: ['Photoshop', 'Illustrator', 'InDesign', 'CorelDRAW']
    },
    {
      code: 'STEP 03 // MOTION',
      title: 'Rhythmic Cut & Motion',
      desc: 'Cutting commercials and bike/action edits in Premiere Pro with custom masking, beat-synced speed ramps, and After Effects keyframe motion graphics.',
      tags: ['Premiere Pro', 'After Effects', 'Speed Ramps']
    },
    {
      code: 'STEP 04 // DELIVERY',
      title: 'Color Grade & Multi-Format Master',
      desc: 'Finishing with cohesive color grading, crisp typography checks, print-ready CMYK PDFs, and social-ready MP4 masters ready to publish.',
      tags: ['Color Look-Dev', 'Print PDF', 'Social Reels']
    }
  ];

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 3D Cube Preloader
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  if (preloader && !reducedMotion) {
    let pct = 0;
    const stepTimer = setInterval(() => {
      pct += Math.floor(Math.random() * 16) + 9;
      if (pct >= 100) {
        pct = 100;
        clearInterval(stepTimer);
        if (preloaderCount) preloaderCount.textContent = '100%';
        setTimeout(() => {
          preloader.classList.add('is-done');
          setTimeout(() => preloader.setAttribute('hidden', ''), 650);
        }, 200);
      } else if (preloaderCount) {
        preloaderCount.textContent = `${pct}%`;
      }
    }, 52);
  } else if (preloader) {
    preloader.setAttribute('hidden', '');
  }

  // Pointer State
  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };

  // Mouse-Reactive Floating Crimson Embers
  const emberCanvas = document.getElementById('emberCanvas');
  if (emberCanvas && !reducedMotion) {
    const ctx = emberCanvas.getContext('2d');
    let width = (emberCanvas.width = window.innerWidth);
    let height = (emberCanvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = emberCanvas.width = window.innerWidth;
      height = emberCanvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 62 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.7,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.55 + 0.18),
      alpha: Math.random() * 0.65 + 0.25,
      hue: Math.random() > 0.25 ? '#ff2434' : '#ff6b3d'
    }));

    function drawEmbers() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 1) {
            const force = (1 - dist / 120) * 1.45;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff1e2d';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      requestAnimationFrame(drawEmbers);
    }
    requestAnimationFrame(drawEmbers);
  }

  // Custom Cursor, Spotlight & Multi-Layer 3D Hero Depth Parallax
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const mouseGlow = document.getElementById('mouseGlow');
  const parallaxLayers = document.querySelectorAll('.parallax-layer');
  const heroBgType = document.querySelector('.hero-bg-type');

  if (isFinePointer && !reducedMotion && cursorDot && cursorRing && mouseGlow) {
    document.body.classList.add('has-custom-cursor');
    let ringX = pointer.x;
    let ringY = pointer.y;

    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      cursorDot.style.left = `${pointer.x}px`;
      cursorDot.style.top = `${pointer.y}px`;
      mouseGlow.style.left = `${pointer.x}px`;
      mouseGlow.style.top = `${pointer.y}px`;

      cursorDot.classList.add('is-visible');
      cursorRing.classList.add('is-visible');
      mouseGlow.classList.add('is-visible');

      const normX = pointer.x / window.innerWidth - 0.5;
      const normY = pointer.y / window.innerHeight - 0.5;
      parallaxLayers.forEach((layer) => {
        const depth = Number(layer.dataset.depth) || 0.2;
        const moveX = normX * depth * 60;
        const moveY = normY * depth * 45;
        if (layer === heroBgType) {
          layer.style.transform = `translate(calc(-50% + ${moveX.toFixed(1)}px), calc(-56% + ${moveY.toFixed(1)}px))`;
        } else {
          layer.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
        }
      });
    });

    window.addEventListener('mousedown', () => cursorDot.classList.add('is-pressed'));
    window.addEventListener('mouseup', () => cursorDot.classList.remove('is-pressed'));
    document.addEventListener('mouseleave', () => {
      pointer.active = false;
      cursorDot.classList.remove('is-visible');
      cursorRing.classList.remove('is-visible');
      mouseGlow.classList.remove('is-visible');
    });

    function animateCursorRing() {
      ringX += (pointer.x - ringX) * 0.16;
      ringY += (pointer.y - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursorRing);
    }
    requestAnimationFrame(animateCursorRing);

    const interactiveSel = 'a, button, .work-card, .bento-reel-mini, .angled-screen, .doc-row, input, select, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSel)) cursorRing.classList.add('is-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSel)) cursorRing.classList.remove('is-hover');
    });
  }

  // 3D Tilt Cards & Magnetic Buttons
  if (isFinePointer && !reducedMotion) {
    document.querySelectorAll('.work-card, #heroPortraitCard, .milestone-card, .bento-stat-hero').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        const rotY = ((x / rect.width) - 0.5) * 10;
        const rotX = -((y / rect.height) - 0.5) * 10;

        card.style.setProperty('--mx', `${px}%`);
        card.style.setProperty('--my', `${py}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn-red, .btn-ghost').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Current year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Staggered Scroll-3D Reveals, Skills Fill & Stat Count-Up
  document.querySelectorAll('.works-grid .work-card').forEach((card, i) => {
    card.style.setProperty('--delay', `${(i % 3) * 80}ms`);
  });
  document.querySelectorAll('.journey-cards .milestone-card').forEach((card, i) => {
    card.style.setProperty('--delay', `${i * 110}ms`);
  });

  const scroll3dEls = document.querySelectorAll('.scroll-3d');
  const skillsGrid = document.getElementById('skillsGrid');
  const skillFills = document.querySelectorAll('.skill-fill');
  const countNums = document.querySelectorAll('.count-num');

  function animateCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = Number(el.dataset.target) || 0;
    if (reducedMotion) {
      el.textContent = String(target);
      return;
    }
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / 900);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function fillSkills() {
    skillFills.forEach((bar) => {
      bar.style.width = bar.dataset.width || '85%';
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target === skillsGrid || entry.target.contains(skillsGrid)) fillSkills();
            entry.target.querySelectorAll('.count-num').forEach(animateCounter);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    scroll3dEls.forEach((el) => observer.observe(el));
    if (skillsGrid) observer.observe(skillsGrid);
  } else {
    scroll3dEls.forEach((el) => el.classList.add('is-visible'));
    fillSkills();
    countNums.forEach(animateCounter);
  }

  // Scroll Progress Bar, Scroll-Linked Beams & Active Nav
  const scrollProgress = document.getElementById('scrollProgress');
  const beam1 = document.querySelector('.neon-x-behind .b1');
  const beam2 = document.querySelector('.neon-x-behind .b2');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (!reducedMotion && beam1 && beam2) {
      const shift = Math.min(scrollTop * 0.03, 18);
      beam1.style.transform = `rotate(${35 + shift}deg)`;
      beam2.style.transform = `rotate(${-35 - shift}deg)`;
    }
    let currentId = '';
    const marker = scrollTop + window.innerHeight * 0.35;
    for (const sec of sections) {
      if (sec.offsetTop <= marker) currentId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Interactive Process Step Switcher
  const processSteps = document.getElementById('processSteps');
  const processSpotlight = document.getElementById('processSpotlight');
  const processStepCode = document.getElementById('processStepCode');
  const processTitle = document.getElementById('processTitle');
  const processDesc = document.getElementById('processDesc');
  const processTags = document.getElementById('processTags');

  if (processSteps && processSpotlight) {
    const btns = processSteps.querySelectorAll('.process-step-btn');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.step) || 0;
        const data = PROCESS_DATA[idx];
        if (!data) return;

        btns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        processSpotlight.classList.add('is-flipping');
        setTimeout(() => {
          if (processStepCode) processStepCode.textContent = data.code;
          if (processTitle) processTitle.textContent = data.title;
          if (processDesc) processDesc.textContent = data.desc;
          if (processTags) {
            processTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
          }
          processSpotlight.classList.remove('is-flipping');
        }, 160);
      });
    });
  }

  // Mobile drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hasAttribute('hidden');
      if (isOpen) {
        mobileDrawer.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.removeAttribute('hidden');
        menuToggle.setAttribute('aria-expanded', 'true');
      }
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      workCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        if (show) card.removeAttribute('hidden');
        else card.setAttribute('hidden', '');
      });
    });
  });

  // Video card hover preview
  workCards.forEach((card) => {
    const vid = card.querySelector('video');
    if (!vid) return;
    card.addEventListener('mouseenter', () => vid.play().catch(() => {}));
    card.addEventListener('mouseleave', () => vid.pause());
  });

  // About Portrait Photo Switcher
  const aboutPortraitImg = document.getElementById('aboutPortraitImg');
  const aboutPhotoTabs = document.querySelectorAll('.about-photo-tab');
  const ABOUT_PHOTOS = {
    editing: {
      src: 'assets/portrait/anandha-editing.jpg',
      alt: 'Anandha Pathmanaban editing video timeline on laptop',
      sketch: false
    },
    portrait: {
      src: 'assets/portrait/anandha-hero.jpg',
      alt: 'Anandha Pathmanaban outdoor portrait',
      sketch: false
    },
    sketch: {
      src: 'assets/portrait/anandha-sketch.jpg',
      alt: 'Anandha Pathmanaban pencil sketch portrait illustration',
      sketch: true
    }
  };
  if (aboutPortraitImg && aboutPhotoTabs.length) {
    aboutPhotoTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const entry = ABOUT_PHOTOS[tab.dataset.photo];
        if (!entry) return;
        aboutPhotoTabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        aboutPortraitImg.src = entry.src;
        aboutPortraitImg.alt = entry.alt;
        aboutPortraitImg.classList.toggle('is-sketch', entry.sketch);
      });
    });
  }

  // Project Modal
  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const modalImage = document.getElementById('modalImage');
  const modalVideo = document.getElementById('modalVideo');
  const modalCategory = document.getElementById('modalCategory');
  const modalYear = document.getElementById('modalYear');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalRole = document.getElementById('modalRole');
  const modalTools = document.getElementById('modalTools');
  const modalDeliverables = document.getElementById('modalDeliverables');

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;

    if (data.type === 'video') {
      modalImage.setAttribute('hidden', '');
      modalImage.removeAttribute('src');
      modalVideo.removeAttribute('hidden');
      modalVideo.src = data.media;
      modalVideo.play().catch(() => {});
    } else {
      modalVideo.pause();
      modalVideo.setAttribute('hidden', '');
      modalVideo.removeAttribute('src');
      modalImage.removeAttribute('hidden');
      modalImage.src = data.media;
      modalImage.alt = data.alt;
    }

    modalCategory.textContent = data.category;
    modalYear.textContent = data.year;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalRole.textContent = data.role;
    modalTools.textContent = data.tools;
    modalDeliverables.textContent = data.deliverables;

    projectModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
    }
    projectModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  workCards.forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => openProjectModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  document.querySelectorAll('[data-project-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectTrigger));
  });

  if (closeProjectModalBtn) closeProjectModalBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // Video Reel Modal
  const reelModal = document.getElementById('reelModal');
  const closeReelModalBtn = document.getElementById('closeReelModal');
  const openReelTriggers = document.querySelectorAll('[data-open-reel]');
  const reelVideoPlayer = document.getElementById('reelVideoPlayer');
  const reelChapterTag = document.getElementById('reelChapterTag');
  const chapterPills = document.querySelectorAll('.chapter-pill');

  function loadReelChapter(idx, autoplay = true) {
    const reel = REELS[idx] || REELS[0];
    chapterPills.forEach((pill, i) => pill.classList.toggle('is-active', i === idx));
    if (reelChapterTag) reelChapterTag.textContent = reel.label;
    if (reelVideoPlayer) {
      reelVideoPlayer.src = reel.src;
      if (autoplay) reelVideoPlayer.play().catch(() => {});
    }
  }

  function openReelModal() {
    if (!reelModal) return;
    reelModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    loadReelChapter(0, true);
  }

  function closeReelModal() {
    if (!reelModal) return;
    if (reelVideoPlayer) {
      reelVideoPlayer.pause();
      reelVideoPlayer.removeAttribute('src');
    }
    reelModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  openReelTriggers.forEach((t) => {
    t.addEventListener('click', openReelModal);
    if (t.getAttribute('role') === 'button') {
      t.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openReelModal();
        }
      });
    }
  });
  if (closeReelModalBtn) closeReelModalBtn.addEventListener('click', closeReelModal);
  if (reelModal) {
    reelModal.addEventListener('click', (e) => {
      if (e.target === reelModal) closeReelModal();
    });
  }
  chapterPills.forEach((pill) => {
    pill.addEventListener('click', () => loadReelChapter(Number(pill.dataset.chapter) || 0, true));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal && !projectModal.hasAttribute('hidden')) closeProjectModal();
      if (reelModal && !reelModal.hasAttribute('hidden')) closeReelModal();
    }
  });

  // Toast & Copy Email
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.removeAttribute('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.setAttribute('hidden', ''), 2800);
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'anandhapathmanaban00@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied anandhapathmanaban00@gmail.com');
      } catch {
        showToast('Email: anandhapathmanaban00@gmail.com');
      }
    });
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const brief = contactForm.brief.value.trim();

      formStatus.classList.remove('is-error');
      if (!name || !email || !email.includes('@') || !brief) {
        formStatus.classList.add('is-error');
        formStatus.textContent = 'Please complete your name, a valid email, and a project brief.';
        return;
      }

      formStatus.textContent = `Thanks, ${name}! Your ${contactForm.scope.value} brief is ready—reach me directly at anandhapathmanaban00@gmail.com.`;
      showToast('Message prepared');
      contactForm.reset();
    });
  }
})();
