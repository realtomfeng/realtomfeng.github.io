// The sky around the plate, on every page: twinkling stars, the odd meteor, and plates that
// shift a little with a fine pointer (site.css: .sky, .sky-star, .meteor, --px/--py).
// Decoration only: aria-hidden, no pointer events, nothing that carries content.
(() => {
  const sheet = document.querySelector('.sheet');
  if (!sheet) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const portrait = matchMedia('(max-width: 1059px)');
  const policy = sheet.classList.contains('sheet--policy');

  // Reference pages: section rings already in view at load are plotted, never left part-drawn
  // (site.css: ring-plot). The homepage's bands are handled by site.js.
  if (policy) {
    for (const el of sheet.querySelectorAll('.policy-section, .colophon')) {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-ruled');
    }
  }

  const sky = document.createElement('div');
  sky.className = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  const drift = sky.appendChild(document.createElement('div'));
  drift.className = 'sky-drift';
  sheet.prepend(sky); // first on the sheet, so it paints under everything else

  // The comp unit (site.css --u) in px: 1536 across the landscape plate, 640 across the tablet one
  // (561–1059px), 390 across the portrait one.
  const tablet = matchMedia('(min-width: 561px) and (max-width: 1059px)');
  const unit = () => (tablet.matches ? sheet.clientWidth / 640 : portrait.matches ? Math.min(sheet.clientWidth, 520) / 390 : sheet.clientWidth / 1536);

  // Where the sky is not clear, in sheet px: lettering, the instrument and the constellations, padded.
  // Reference pages keep the whole prose column clear below the head: stars sit in the head and the margin
  // (the portrait margin is 20px, so there they may also sit in the gaps between sections, clear of text).
  const AVOID = '.axis, .masthead, h1, h2, p, li, figcaption, .measure, .horizon, .cta, .status-ring, .constellation-a, .constellation-b, .hero-figure, video, .shots';
  const blocked = (pad, avoid = AVOID) => {
    const s = sheet.getBoundingClientRect();
    const box = (r) => ({ l: r.left - s.left - pad, t: r.top - s.top - pad, r: r.right - s.left + pad, b: r.bottom - s.top + pad });
    const rects = [...sheet.querySelectorAll(avoid)].map((el) => el.getBoundingClientRect()).filter((r) => r.width && r.height).map(box);
    if (policy && !portrait.matches && avoid === AVOID) {
      const head = sheet.querySelector('.policy-head').getBoundingClientRect();
      const right = Math.max(...[...sheet.querySelectorAll('.policy-lead, .policy-text')].map((el) => el.getBoundingClientRect().right));
      rects.push({ l: -Infinity, t: head.bottom - s.top, r: right - s.left + pad, b: Infinity });
    }
    return rects;
  };
  const hits = (rects, l, t, r, b) => rects.some((x) => r > x.l && l < x.r && b > x.t && t < x.b);

  // Stars from a fixed seed per page, so a page always shows the same sky (for a given layout).
  let seed = 2166136261;
  for (const c of location.pathname) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
  const mulberry = (a) => () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  let placedWidth = 0;
  const place = () => {
    const u = unit();
    const rand = mulberry(seed);
    const rects = blocked(12 * u);
    const W = sheet.clientWidth;
    const H = sheet.clientHeight;
    const stars = [];
    // ponytail: rejection sampling, 2000 tries for 28 stars; the portrait plate packs them closer
    // (32u apart, not 56u) so 20 or more still fit between the words
    const gap = (portrait.matches ? 32 : 56) * u;
    for (let i = 0; i < 2000 && stars.length < 28; i++) {
      const size = (10 + rand() * 10) * u;
      const x = rand() * W;
      const y = rand() * H;
      if (x < size || x > W - size || y < size || y > H - size) continue;
      if (hits(rects, x - size, y - size, x + size, y + size)) continue;
      if (stars.some((p) => Math.hypot(p.x - x, p.y - y) < gap)) continue;
      stars.push({ x, y, size });
    }
    for (const el of drift.querySelectorAll('.sky-star')) el.remove();
    for (const { x, y, size } of stars) {
      const el = document.createElement('i');
      el.className = 'sky-star';
      const period = 2.5 + rand() * 4.5;
      el.style.cssText = `left:calc(${(x / u).toFixed(1)} * var(--u));top:calc(${(y / u).toFixed(1)} * var(--u));`
        + `--s:calc(${(size / u).toFixed(1)} * var(--u));--o:${(0.7 + rand() * 0.3).toFixed(2)};`
        + `--t:${period.toFixed(2)}s;--d:${(-rand() * period).toFixed(2)}s`;
      drift.append(el);
    }
    placedWidth = sheet.clientWidth;
  };
  document.fonts.ready.then(place);
  let resizing = 0;
  addEventListener('resize', () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => { if (sheet.clientWidth !== placedWidth) place(); }, 150);
  });

  // Meteors fly only over open sky, never behind running text: on the homepage while the chart is
  // at least 40% in view, elsewhere while the page head is in view, and never below that region.
  const region = sheet.querySelector(policy ? '.policy-head' : '.chart');
  let open = false;
  if (region) {
    new IntersectionObserver(([e]) => { open = e.isIntersecting && e.intersectionRatio >= (policy ? 0 : 0.4); },
      { threshold: policy ? 0 : [0, 0.4] }).observe(region);
  }

  // A meteor: a thin chalk streak across the upper part of the window, never over the card figure,
  // the masthead or the hero's lettering. It runs in the sky layer, under everything else. Options (comp units, degrees, ms)
  // pin any of its random choices.
  const meteor = (o = {}) => {
    if (still.matches) return;
    const u = unit();
    const s = sheet.getBoundingClientRect();
    const floor = region ? region.getBoundingClientRect().bottom - s.top : Infinity;
    const rects = blocked(16 * u, '.masthead, .measure, .chart .app-title, .chart p, .cta, .policy-title, .policy-meta, .policy-lead');
    const pinned = o.x != null && o.y != null;
    for (let i = 0; i < (pinned ? 1 : 40); i++) {
      const a = ((o.angle ?? 20 + Math.random() * 15) * Math.PI) / 180;
      const dir = o.dir ?? (Math.random() < 0.5 ? -1 : 1);
      // 120–260u on the landscape plate; half on the 390-unit portrait one, the same share of the screen
      const len = (o.length ?? (120 + Math.random() * 140) * (portrait.matches ? 0.5 : 1)) * u;
      const travel = len * 1.1;
      const x = pinned ? o.x * u : Math.random() * s.width;
      const y = pinned ? o.y * u : Math.max(0, -s.top) + innerHeight * (0.08 + Math.random() * (portrait.matches ? 0.47 : 0.37));
      const dx = Math.cos(a) * dir;
      const dy = Math.sin(a);
      // the path from the tail's first position to the head's last
      const xs = [x - dx * len * 0.15, x + dx * travel];
      const ys = [y - dy * len * 0.15, y + dy * travel];
      const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      if (!pinned && (l < 0 || r > s.width || b > floor || hits(rects, l, t, r, b))) continue;
      const el = document.createElement('i');
      el.className = 'meteor';
      el.style.cssText = `left:${(x - len).toFixed(1)}px;top:${y.toFixed(1)}px;width:${len.toFixed(1)}px`;
      const turn = `rotate(${dir > 0 ? a : Math.PI - a}rad)`;
      drift.append(el);
      el.animate([
        { transform: `translate(0, 0) ${turn} scaleX(.15)`, opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { opacity: 0.85, offset: 0.6 },
        { transform: `translate(${(dx * travel).toFixed(1)}px, ${(dy * travel).toFixed(1)}px) ${turn} scaleX(1)`, opacity: 0 },
      ], { duration: o.duration ?? 500 + Math.random() * 400, easing: 'cubic-bezier(.3, .6, .5, 1)' })
        .finished.then(() => el.remove(), () => el.remove());
      return true;
    }
    return false;
  };

  // One every 7–16s, the first 2.5–4s after load so a visitor sees one; none while the tab is hidden.
  // When the sky is not in view, or no clear path fits (on a phone the figure fills the top of the
  // window), it tries again in 1s.
  let timer = 0;
  const schedule = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const shown = !document.hidden && open && meteor();
      schedule(shown || document.hidden ? 7000 + Math.random() * 9000 : 1000);
    }, ms);
  };
  // Capture hook for review tooling (not a global): document.dispatchEvent(new CustomEvent('sky:meteor', { detail }))
  document.addEventListener('sky:meteor', (e) => meteor(e.detail || {}));

  // Pointer depth: --px/--py from the viewport centre; site.css eases each plate's translate over
  // 0.6s, so nothing here runs while the pointer is still. Written on the moving layers, not the
  // sheet (an inherited change restyles the whole page), and at most every 100ms: every write
  // costs a main-thread frame that also restyles each running ambient animation, and the 0.6s
  // ease hides the steps (measured at 4x CPU throttle; see .impeccable/review/motion2).
  const movers = sheet.querySelectorAll('.chart-rings-drift, .sky-drift, .constellation-a, .constellation-b, .clouds, .galaxy');
  let px = 0;
  let py = 0;
  let queued = 0;
  const write = () => {
    queued = 0;
    for (const el of movers) {
      el.style.setProperty('--px', px.toFixed(3));
      el.style.setProperty('--py', py.toFixed(3));
    }
  };
  const move = (e) => {
    px = (e.clientX / innerWidth) * 2 - 1;
    py = (e.clientY / innerHeight) * 2 - 1;
    queued ||= setTimeout(write, 100);
  };
  const leave = (e) => {
    if (e.relatedTarget) return;
    px = py = 0;
    queued ||= setTimeout(write, 100);
  };

  const sync = () => {
    clearTimeout(timer);
    if (!still.matches) schedule(2500 + Math.random() * 1500);
    const on = fine.matches && !still.matches;
    document[on ? 'addEventListener' : 'removeEventListener']('pointermove', move, { passive: true });
    document[on ? 'addEventListener' : 'removeEventListener']('mouseout', leave);
    if (!on) {
      for (const el of movers) {
        el.style.removeProperty('--px');
        el.style.removeProperty('--py');
      }
    }
  };
  sync();
  still.addEventListener('change', sync);
  fine.addEventListener('change', sync);
})();
