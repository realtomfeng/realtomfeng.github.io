// Draggable centering guides, and the reading they take on load. Without this file the figure is a static diagram.
(() => {
  // Section rules already in view at load are drawn, never left part-ruled (site.css: rule-out).
  for (const el of document.querySelectorAll('.band, .policy-section, .colophon')) {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-ruled');
  }

  const measure = document.querySelector('.measure');
  if (!measure) return;

  // The sample card's cut edge, in figure units (origin = .measure top-left, 415 wide), measured from
  // sample-card.png: cut at x 9 and 657.5, y 11 and 939.9 of 668 × 952, drawn at 344/668 from
  // (39.5, 33.37). The guides are the inner-border lines, and a border is the gap between a guide
  // and the cut edge on its side: the app's two steps, outline the card, then measure the border.
  // At rest (site.css --g-*) each guide sits on the printed border's keyline (image x 35.67 and
  // 630.95, y 37.37 and 913.39), so the reading at rest is the card's own: L/R 50/50, T/B 50/50.
  // The artwork was re-registered inside its border to earn that (frame down 4 px, left border
  // 1 px wider, whole pixels, nothing resampled); as first drawn it measured L/R 49/51, T/B 42/58.
  // New card image? Measure it again: EDGE here, --g-* in site.css, the crop marks and the
  // no-script readouts in index.html.
  const EDGE = { left: 44.14, right: 378.11, top: 39.05, bottom: 517.4 };
  const LIMITS = { left: [46, 100], right: [323, 377], top: [40.5, 95], bottom: [462, 516] };
  const LABELS = { left: 'Left guide', right: 'Right guide', top: 'Top guide', bottom: 'Bottom guide' };

  // Pure: two border widths -> "52/48".
  const ratio = (a, b) => {
    const p = Math.round((100 * a) / (a + b));
    return `${p}/${100 - p}`;
  };

  // Verdict colour of a readout from its worse side as displayed, so colour never disagrees with
  // the digits. Bands are the app's front-of-card ladder; the colours live in site.css (--v-*).
  const BANDS = [[45, 'green'], [40, 'lime'], [35, 'yellow'], [30, 'orange'], [0, 'red']];
  const worse = (text) => {
    const p = parseInt(text, 10); // "52/48" -> 52
    return Math.min(p, 100 - p);
  };
  const band = (w) => (w === 50 ? 'gold' : BANDS.find(([min]) => w >= min)[1]);
  const verdict = (text) => band(worse(text));
  console.assert(['50/50', '52/48', '57/43', '61/39', '67/33', '71/29'].map(verdict).join() === 'gold,green,lime,yellow,orange,red', 'verdict bands');

  // Centering grade each company's standard allows, from the worse axis as displayed: the app's
  // front-of-card ladders (CenteringCalculator.swift). Centering only, never a predicted grade.
  // ponytail: CGC's Pristine 10 (50/50 only) is shown as plain "CGC 10"; add [50, '10P'] to split it out.
  const LADDERS = [
    ['PSA', [[45, '10'], [40, '9'], [35, '8'], [30, '7'], [20, '6'], [0, '<6']]],
    ['BGS', [[50, '10'], [45, '9.5'], [40, '9'], [35, '8.5'], [0, '<8.5']]],
    ['CGC', [[45, '10'], [40, '9'], [35, '8'], [30, '7'], [0, '<7']]],
  ];
  const grades = (w) => LADDERS.map(([name, steps]) => `${name} ${steps.find(([min]) => w >= min)[1]}`);
  console.assert(grades(50).join() === 'PSA 10,BGS 10,CGC 10' && grades(48).join() === 'PSA 10,BGS 9.5,CGC 10'
    && grades(39).join() === 'PSA 8,BGS 8.5,CGC 8' && grades(19).join() === 'PSA <6,BGS <8.5,CGC <7', 'grade ladders');

  const css = getComputedStyle(measure);
  const initial = {};
  for (const k of Object.keys(LIMITS)) initial[k] = parseFloat(css.getPropertyValue(`--g-${k}`));
  const g = { ...initial };

  const lrOut = document.getElementById('lr-readout');
  const tbOut = document.getElementById('tb-readout');
  const gradeOut = document.getElementById('grade-readout');
  let shownWorst;
  const write = (out, text) => {
    if (out.textContent === text) return;
    out.textContent = text;
    out.closest('.readout').style.setProperty('--verdict', `var(--v-${verdict(text)})`);
  };

  const lr = () => ratio(g.left - EDGE.left, EDGE.right - g.right);
  const tb = () => ratio(g.top - EDGE.top, EDGE.bottom - g.bottom);

  console.assert(lr() === '50/50' && tb() === '50/50', 'initial guides must read the card: L/R 50/50, T/B 50/50', lr(), tb());

  const guides = {};
  for (const k of Object.keys(LIMITS)) guides[k] = measure.querySelector(`.guide--${k}`);

  const render = () => {
    const lrText = lr();
    const tbText = tb();
    write(lrOut, lrText);
    write(tbOut, tbText);
    const worst = Math.min(worse(lrText), worse(tbText));
    if (worst !== shownWorst) {
      shownWorst = worst;
      gradeOut.querySelectorAll('.grade').forEach((el, i) => { el.textContent = grades(worst)[i]; });
      gradeOut.closest('.readout').style.setProperty('--verdict', `var(--v-${band(worst)})`);
    }
    for (const [k, el] of Object.entries(guides)) {
      measure.style.setProperty(`--g-${k}`, g[k]);
      el.setAttribute('aria-valuenow', Math.round(g[k] * 100) / 100);
      el.setAttribute('aria-valuetext', k === 'left' || k === 'right' ? `L/R ${lrText}` : `T/B ${tbText}`);
    }
  };

  const set = (k, v) => {
    const [min, max] = LIMITS[k];
    g[k] = Math.min(max, Math.max(min, v));
    render();
  };

  // Glides: one requestAnimationFrame loop eases any guides toward targets, through the same render().
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const expoOut = (t) => 1 - 2 ** (-10 * t);
  const cubicInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
  const tweens = new Map(); // guide -> { from, to, t0, dur, ease, next }
  const held = new Set(); // guides the visitor has taken; the load reading leaves them alone
  let checkRest = false; // true while the load reading runs untouched
  let onRest = null; // run once when the load reading has settled
  let raf = 0;

  const tick = (now) => {
    for (const [k, tw] of tweens) {
      const t = Math.max(0, now - tw.t0) / tw.dur;
      g[k] = t >= 1 ? tw.to : tw.from + (tw.to - tw.from) * tw.ease(t);
      if (t < 1) continue;
      // a chained phase starts where this one ended, timed from its scheduled end
      if (tw.next) tweens.set(k, { ...tw.next, from: tw.to, t0: tw.t0 + tw.dur + tw.next.delay });
      else tweens.delete(k);
    }
    render();
    raf = tweens.size ? requestAnimationFrame(tick) : 0;
    if (raf) return;
    for (const o of [lrOut, tbOut, gradeOut]) o.removeAttribute('aria-busy');
    if (checkRest) {
      checkRest = false;
      console.assert(lr() === '50/50' && tb() === '50/50', 'the reading must settle on L/R 50/50, T/B 50/50', lr(), tb());
    }
    if (onRest) {
      const f = onRest;
      onRest = null;
      f();
    }
  };

  // then: an optional second phase per guide, { to, dur, delay, ease }, run when the first ends.
  const glide = (to, dur, { delay = {}, ease = expoOut, then } = {}) => {
    if (still.matches) {
      Object.assign(g, then ? then.to : to);
      return render();
    }
    const t0 = performance.now();
    raf ||= requestAnimationFrame(tick);
    for (const [k, v] of Object.entries(to)) {
      const next = then && { to: then.to[k], dur: then.dur, delay: then.delay?.[k] || 0, ease: then.ease || expoOut, next: null };
      tweens.set(k, { from: g[k], to: v, t0: t0 + (delay[k] || 0), dur, ease, next });
    }
    for (const o of [lrOut, tbOut, gradeOut]) o.setAttribute('aria-busy', 'true'); // no live-region chatter mid-glide
  };

  // The visitor takes a guide: it leaves any glide at once and follows the hand.
  const take = (k) => {
    tweens.delete(k);
    held.add(k);
    checkRest = false;
  };

  const reset = () => glide(initial, 260);

  for (const [k, el] of Object.entries(guides)) {
    const vertical = k === 'left' || k === 'right'; // the line is vertical, so it moves along x
    el.setAttribute('role', 'slider');
    el.tabIndex = 0;
    el.setAttribute('aria-label', LABELS[k]);
    el.setAttribute('aria-orientation', vertical ? 'horizontal' : 'vertical');
    el.setAttribute('aria-valuemin', LIMITS[k][0]);
    el.setAttribute('aria-valuemax', LIMITS[k][1]);

    const toUnits = (e) => {
      const r = measure.getBoundingClientRect();
      const unit = r.width / 415;
      return vertical ? (e.clientX - r.left) / unit : (e.clientY - r.top) / unit;
    };

    let grab = null; // pointer offset from the guide at pointerdown, so grabbing off-centre does not jump
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      take(k);
      el.setPointerCapture(e.pointerId);
      // flatten first (site.css drops any tilt or scroll tip while dragging), then measure the
      // flat figure, so the grab offset and every move share one frame and the drag stays 1:1
      el.classList.add('is-dragging');
      el.focus({ preventScroll: true });
      grab = toUnits(e) - g[k];
    });
    el.addEventListener('pointermove', (e) => {
      if (grab === null) return;
      set(k, toUnits(e) - grab);
    });
    const end = () => {
      grab = null;
      el.classList.remove('is-dragging');
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('dblclick', reset);

    el.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 2.5 : 0.5; // a border is about 13 units, so half a unit is about one point of the ratio
      const [min, max] = LIMITS[k];
      const moves = {
        ArrowLeft: -step, ArrowUp: -step,
        ArrowRight: step, ArrowDown: step,
      };
      if (!(e.key in moves || e.key === 'Home' || e.key === 'End')) return;
      e.preventDefault();
      take(k);
      if (e.key in moves) set(k, g[k] + moves[e.key]);
      else glide({ [k]: e.key === 'Home' ? min : max }, 260);
    });
  }

  // Light on the card (site.css: .card-glint): one chalk band swept across the face. The only
  // writer of --gx: between sweeps it rests at its registered -30%, off the face. Never while a
  // guide is held, so no band crosses a drag.
  const glint = measure.querySelector('.card-glint');
  let readDone = false;
  const sweep = () => {
    readDone = true;
    if (still.matches || !glint || measure.querySelector('.guide.is-dragging')) return;
    glint.animate({ '--gx': ['-25%', '125%'] }, { duration: 700, easing: 'cubic-bezier(.45, 0, .2, 1)' });
  };

  // Without a fine pointer there is no tilt (site.css tips the figure on scroll instead): the glint
  // sweeps again each time the figure comes back into view.
  let out = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && out && readDone && !fine.matches) sweep();
    out = !e.isIntersecting;
  }, { threshold: 0.4 }).observe(measure);

  // The figure tilts toward a fine pointer and the glint follows it (site.css flattens it at once
  // while a guide is hovered, focused or dragged). Measured from the untransformed layout box.
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  measure.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !fine.matches || still.matches) return;
    const c = measure.offsetParent.getBoundingClientRect();
    const nx = (e.clientX - c.left - measure.offsetLeft) / measure.offsetWidth;
    const ny = (e.clientY - c.top - measure.offsetTop) / measure.offsetHeight;
    measure.style.setProperty('--tx', clamp(nx * 2 - 1).toFixed(3));
    measure.style.setProperty('--ty', clamp(ny * 2 - 1).toFixed(3));
    // the card face is 39.5…383.5 × 33.5…523.5 of the figure's 415 × 560
    measure.style.setProperty('--mx', `${((nx * 415 - 39.5) / 3.44).toFixed(1)}%`);
    measure.style.setProperty('--my', `${((ny * 560 - 33.5) / 4.9).toFixed(1)}%`);
    measure.classList.add('is-tilting');
  });
  measure.addEventListener('pointerleave', () => measure.classList.remove('is-tilting'));

  // The knobs ripple (site.css) until the visitor first takes or focuses a guide.
  measure.classList.add('is-live');
  for (const el of Object.values(guides)) {
    for (const type of ['pointerdown', 'focus']) {
      el.addEventListener(type, () => measure.classList.add('is-handled'), { once: true });
    }
  }

  // The reading is taken once per load, like calipers: from the painted rest state all four
  // guides sweep in over the card, then draw back onto its printed border, the readouts
  // recomputing all the way.
  // Starts once the figure is on screen, the card image has loaded (never if it fails) and the
  // card has developed (site.css: card-develop). Then the glint sweeps once.
  // A bfcache restore keeps the settled state; nothing replays.
  const START = { left: 80, right: 349, top: 62, bottom: 480 }; // reads L/R 55/45, T/B 38/62 (PSA 8, BGS 8.5, CGC 8)
  if (!still.matches) {
    const card = measure.querySelector('.sample-card');
    const developed = Promise.all(card.getAnimations().map((a) => a.finished)).catch(() => {});
    // Arriving through the page fade, the reading waits for the fade to finish. pagereveal precedes
    // the next rAF, so the rAF only settles it if pagereveal was missed or is unsupported.
    let reveal;
    const revealed = new Promise((res) => { reveal = res; });
    addEventListener('pagereveal', (e) => reveal(e.viewTransition?.finished), { once: true });
    requestAnimationFrame(() => reveal(document.activeViewTransition?.finished));
    const read = () => {
      const open = {};
      for (const k of Object.keys(initial)) if (!held.has(k)) open[k] = START[k];
      checkRest = !held.size;
      onRest = sweep;
      glide(open, 280, { ease: cubicInOut, then: { to: initial, dur: 800, delay: { top: 120, bottom: 120 } } });
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const go = () => Promise.all([revealed, developed]).then(read, read);
      if (card.complete && card.naturalWidth) go();
      else if (!card.complete) card.addEventListener('load', go, { once: true });
    });
    io.observe(measure);
  }

  render();

  // The guides are live: reveal the caption's hint (its space is already reserved, so nothing moves).
  measure.querySelector('.caption-hint')?.removeAttribute('aria-hidden');
})();
