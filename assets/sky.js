// The live sky in a page's head: twinkling stars and the odd meteor (site.css: .sky, .sky-star, .meteor).
// Decoration only: aria-hidden, no pointer events, nothing that carries content.
(() => {
  const sheet = document.querySelector('.hero, .page-head');
  if (!sheet) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-width: 1059px)');

  const sky = document.createElement('div');
  sky.className = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  const drift = sky.appendChild(document.createElement('div'));
  drift.className = 'sky-drift';
  sheet.prepend(sky); // first in the head, under its content

  // Where the sky is not clear, in sheet px: lettering, cards and pictures, padded.
  const AVOID = 'h1, h2, h3, p, li, figcaption, .btn, .pill, .glass, .card, .measure, .hero-card, img, video';
  const blocked = (pad, avoid = AVOID) => {
    const s = sheet.getBoundingClientRect();
    const box = (r) => ({ l: r.left - s.left - pad, t: r.top - s.top - pad, r: r.right - s.left + pad, b: r.bottom - s.top + pad });
    return [...sheet.querySelectorAll(avoid)].map((el) => el.getBoundingClientRect()).filter((r) => r.width && r.height).map(box);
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
    const rand = mulberry(seed);
    const rects = blocked(12);
    const W = sheet.clientWidth;
    const H = sheet.clientHeight;
    const stars = [];
    // one star to about 40,000 square px, so a short page head gets fewer
    const count = Math.min(28, Math.max(6, Math.round((W * H) / 40000)));
    // ponytail: rejection sampling, 2000 tries; a crowded head may end up with fewer than count
    const gap = portrait.matches ? 32 : 56;
    for (let i = 0; i < 2000 && stars.length < count; i++) {
      const size = 10 + rand() * 10;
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
      el.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--s:${size.toFixed(1)}px;--o:${(0.7 + rand() * 0.3).toFixed(2)};`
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

  // Meteors fly only while the head is in view, and never below it.
  let open = false;
  new IntersectionObserver(([e]) => { open = e.isIntersecting; }).observe(sheet);

  // A meteor: a thin streak across the upper part of the window, never over the head's lettering or
  // cards. It runs in the sky layer, under everything else. Options (px, degrees, ms) pin any of its
  // random choices.
  const meteor = (o = {}) => {
    if (still.matches) return;
    const s = sheet.getBoundingClientRect();
    const rects = blocked(16, 'h1, p, .btn, .glass, .hero-card');
    const pinned = o.x != null && o.y != null;
    for (let i = 0; i < (pinned ? 1 : 40); i++) {
      const a = ((o.angle ?? 20 + Math.random() * 15) * Math.PI) / 180;
      const dir = o.dir ?? (Math.random() < 0.5 ? -1 : 1);
      // 120–260px, half that on small screens
      const len = o.length ?? (120 + Math.random() * 140) * (portrait.matches ? 0.5 : 1);
      const travel = len * 1.1;
      const x = pinned ? o.x : Math.random() * s.width;
      const y = pinned ? o.y : Math.max(0, -s.top) + innerHeight * (0.08 + Math.random() * (portrait.matches ? 0.47 : 0.37));
      const dx = Math.cos(a) * dir;
      const dy = Math.sin(a);
      // the path from the tail's first position to the head's last
      const xs = [x - dx * len * 0.15, x + dx * travel];
      const ys = [y - dy * len * 0.15, y + dy * travel];
      const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      if (!pinned && (l < 0 || r > s.width || b > s.height || hits(rects, l, t, r, b))) continue;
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
  // When the sky is not in view, or no clear path fits (on a phone the lettering fills most of
  // the head), it tries again in 1s.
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

  const sync = () => {
    clearTimeout(timer);
    if (!still.matches) schedule(2500 + Math.random() * 1500);
  };
  sync();
  still.addEventListener('change', sync);
})();
