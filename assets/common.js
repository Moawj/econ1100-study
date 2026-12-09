/* Shared engine for every page: course/exam config, header and nav, theme, storage,
   text formatting, charts, shuffling and scoring. Course-specific settings live in course.js.

   A page belongs to an exam when its <html> tag has data-exam="<exam id>" (an id from COURSE.exams);
   the course home (the root index.html) has no data-exam. */
(function () {
  'use strict';

  const COURSE = window.COURSE;
  if (!COURSE || !Array.isArray(COURSE.exams) || !COURSE.exams.length) {
    throw new Error('course.js must load before assets/common.js and define window.COURSE with at least one exam.');
  }
  const EXAMS = COURSE.exams;
  const examById = id => EXAMS.find(e => e.id === id) || null;

  const EXAM = document.documentElement.getAttribute('data-exam') || null;
  const C = EXAM ? examById(EXAM) : null;
  if (EXAM && !C) throw new Error('data-exam="' + EXAM + '" is not an exam id in course.js.');
  /* Pages inside an exam folder reach shared files one level up. */
  const ROOT = EXAM ? '../' : '';

  const EXAM_DATE = C ? new Date(C.date) : null;
  const TOPICS = C ? C.topics : {};
  const TOPIC_ORDER = Object.keys(TOPICS);
  const hasReview = Boolean(C && C.review);

  /* Nav for an exam: Home, Read, Review (only if the exam has review exercises), Flashcards, Quizzes, Practice exam. */
  const PAGES = C ? [
    ['index.html', 'Home', 'home'],
    ['read.html', 'Read', 'read'],
    hasReview ? ['review.html', 'Review', 'review'] : null,
    ['flashcards.html', 'Flashcards', 'flashcards'],
    ['quiz.html', 'Quizzes', 'quiz'],
    ['exam.html', 'Practice exam', 'exam']
  ].filter(Boolean) : [];

  /* ---------- Storage (per-browser conveniences only; never required) ---------- */
  const SLUG = COURSE.slug || String(COURSE.code).toLowerCase().replace(/[^a-z0-9]+/g, '');
  function makeStore(ns) {
    return {
      get(key, fallback) {
        try {
          const raw = window.localStorage.getItem(ns + key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (e) { return fallback; }
      },
      set(key, value) {
        try { window.localStorage.setItem(ns + key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
      },
      remove(key) {
        try { window.localStorage.removeItem(ns + key); } catch (e) { /* ignore */ }
      }
    };
  }
  const storeFor = id => makeStore(SLUG + '-' + id + ':');
  const store = storeFor(EXAM || 'course');
  /* The theme is shared by every exam of the course. */
  const themeStore = {
    get() { return makeStore(SLUG + ':').get('theme', null); },
    set(v) { makeStore(SLUG + ':').set('theme', v); }
  };

  /* ---------- Text ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* Math: LaTeX between \( and \) (inline) or \[ and \] (display), rendered with KaTeX
     (assets/katex). Falls back to the raw LaTeX in <code> if KaTeX isn't loaded. */
  function tex(t, display) {
    if (window.katex) {
      try { return window.katex.renderToString(t, { throwOnError: false, displayMode: !!display }); } catch (e) { /* fall through */ }
    }
    return '<code>' + esc(t) + '</code>';
  }
  /* Minimal inline markdown: \( math \), \[ display math \], `code` and **bold** on escaped text. */
  function mdText(s) {
    const parts = String(s).split('`');
    return parts.map((p, i) => {
      if (i % 2 === 1) return '<code>' + esc(p) + '</code>';
      return esc(p).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    }).join('');
  }
  function md(s) {
    return String(s).split(/(\\\(.+?\\\)|\\\[.+?\\\])/).map(seg => {
      if (seg.startsWith('\\(') && seg.endsWith('\\)')) return tex(seg.slice(2, -2), false);
      if (seg.startsWith('\\[') && seg.endsWith('\\]')) return tex(seg.slice(2, -2), true);
      return mdText(seg);
    }).join('');
  }

  /* ---------- Random ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function optionOrder(q) { return shuffle(q.options.map((_, i) => i)); }

  /* ---------- Charts (inline SVG, themed through CSS variables) ---------- */
  function fmt(v) { return Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100); }

  function chartFrame(spec, W, H, body) {
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(spec.title) + '" font-family="var(--font)" font-size="13">' +
      '<text x="16" y="26" font-size="15" font-weight="700" fill="var(--ink)">' + esc(spec.title) + '</text>' +
      (spec.note ? '<text x="16" y="46" font-size="12" fill="var(--ink-2)">' + esc(spec.note) + '</text>' : '') +
      body + '</svg>';
  }

  function lineChart(spec) {
    const W = 720, H = 400, L = 64, R = 120, T = 84, B = 62;
    const pw = W - L - R, ph = H - T - B, n = spec.x.length;
    const xAt = i => L + (n === 1 ? pw / 2 : (i * pw) / (n - 1));
    const yAt = v => T + (1 - v / spec.yMax) * ph;
    let s = '';
    const step = spec.yMax / 4;
    for (let k = 0; k <= 4; k++) {
      const v = k * step, y = yAt(v);
      s += '<line x1="' + L + '" x2="' + (L + pw) + '" y1="' + y + '" y2="' + y + '" stroke="var(--chart-grid)"/>';
      s += '<text x="' + (L - 10) + '" y="' + (y + 4) + '" text-anchor="end" fill="var(--ink-2)">' + fmt(v) + '</text>';
    }
    s += '<text x="16" y="' + (T - 14) + '" font-size="12" fill="var(--ink-2)">' + esc(spec.yLabel) + '</text>';
    spec.x.forEach((xv, i) => {
      s += '<text x="' + xAt(i) + '" y="' + (T + ph + 22) + '" text-anchor="middle" fill="var(--ink-2)">' + esc(xv) + '</text>';
    });
    s += '<text x="' + (L + pw / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="var(--ink-2)">' + esc(spec.xLabel) + '</text>';

    const styles = {
      reference: { stroke: 'var(--ink-2)', width: 1.5, dash: '6 5', dot: false, label: 'var(--ink-2)', weight: 400 },
      muted: { stroke: 'var(--chart-muted)', width: 2.5, dash: '', dot: true, label: 'var(--ink)', weight: 700 },
      accent: { stroke: 'var(--accent)', width: 2.5, dash: '', dot: true, label: 'var(--accent)', weight: 700 }
    };
    spec.series.forEach(ser => {
      const st = styles[ser.style] || styles.accent;
      const d = ser.values.map((v, i) => (i ? 'L' : 'M') + xAt(i) + ' ' + yAt(v)).join(' ');
      s += '<path d="' + d + '" fill="none" stroke="' + st.stroke + '" stroke-width="' + st.width + '"' + (st.dash ? ' stroke-dasharray="' + st.dash + '"' : '') + '/>';
      ser.values.forEach((v, i) => {
        if (st.dot) s += '<circle cx="' + xAt(i) + '" cy="' + yAt(v) + '" r="4" fill="' + st.stroke + '"><title>' + esc(ser.name + ', ' + spec.x[i] + ': ' + v) + '</title></circle>';
        if (ser.labels && i > 0) {
          const dy = ser.labels === 'above' ? -10 : 20;
          s += '<text x="' + xAt(i) + '" y="' + (yAt(v) + dy) + '" text-anchor="middle" font-size="12" fill="var(--ink)">' + fmt(v) + '</text>';
        }
      });
      const lastV = ser.values[ser.values.length - 1];
      s += '<text x="' + (xAt(n - 1) + 16) + '" y="' + (yAt(lastV) + 4) + '" font-weight="' + st.weight + '" fill="' + st.label + '">' + esc(ser.name) + '</text>';
    });
    return chartFrame(spec, W, H, s);
  }

  function histChart(spec) {
    const W = 720, H = 360, L = 40, R = 24, T = 72, B = 60;
    const pw = W - L - R, ph = H - T - B, n = spec.counts.length, band = pw / n;
    const peak = Math.max.apply(null, spec.counts);
    const yAt = v => T + ph - (v / peak) * ph;
    let s = '';
    spec.counts.forEach((c, i) => {
      const x = L + i * band;
      if (c > 0) {
        s += '<rect x="' + (x + 3) + '" y="' + yAt(c) + '" width="' + (band - 6) + '" height="' + (T + ph - yAt(c)) + '" fill="var(--chart-muted)"><title>' + esc(spec.bins[i] + (spec.unit !== undefined ? spec.unit : ' s') + ': ' + c + ' ' + (spec.countLabel || 'runs')) + '</title></rect>';
        s += '<text x="' + (x + band / 2) + '" y="' + (yAt(c) - 7) + '" text-anchor="middle" fill="var(--ink)">' + c + '</text>';
      }
      s += '<text x="' + (x + band / 2) + '" y="' + (T + ph + 20) + '" text-anchor="middle" font-size="11" fill="var(--ink-2)">' + esc(spec.bins[i]) + '</text>';
    });
    s += '<line x1="' + L + '" x2="' + (L + pw) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>';
    s += '<text x="' + (L + pw / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="var(--ink-2)">' + esc(spec.xLabel) + ' — bar labels are number of ' + esc(spec.countLabel || 'runs') + '</text>';
    return chartFrame(spec, W, H, s);
  }

  function boxChart(spec) {
    const W = 720, H = 400, L = 64, R = 40, T = 84, B = 62;
    const pw = W - L - R, ph = H - T - B, n = spec.groups.length, band = pw / n;
    const yAt = v => T + (1 - v / spec.yMax) * ph;
    let s = '';
    const step = spec.yMax / 4;
    for (let k = 0; k <= 4; k++) {
      const v = k * step, y = yAt(v);
      s += '<line x1="' + L + '" x2="' + (L + pw) + '" y1="' + y + '" y2="' + y + '" stroke="var(--chart-grid)"/>';
      s += '<text x="' + (L - 10) + '" y="' + (y + 4) + '" text-anchor="end" fill="var(--ink-2)">' + fmt(v) + '</text>';
    }
    s += '<text x="16" y="' + (T - 14) + '" font-size="12" fill="var(--ink-2)">' + esc(spec.yLabel) + '</text>';
    /* Tooltip wording; defaults suit run-time-by-thread-count data. */
    const pre = spec.groupPrefix !== undefined ? spec.groupPrefix : 'p = ', unit = spec.unit !== undefined ? spec.unit : ' s';
    spec.groups.forEach((g, i) => {
      const cx = L + band * (i + 0.5), bw = Math.min(56, band * 0.45);
      s += '<g><title>' + esc(pre + g.label + ': min ' + g.min + ', Q1 ' + g.q1 + ', median ' + g.med + ', Q3 ' + g.q3 + ', max ' + g.max + unit) + '</title>';
      s += '<line x1="' + cx + '" x2="' + cx + '" y1="' + yAt(g.max) + '" y2="' + yAt(g.q3) + '" stroke="var(--ink-2)" stroke-width="1.5"/>';
      s += '<line x1="' + cx + '" x2="' + cx + '" y1="' + yAt(g.q1) + '" y2="' + yAt(g.min) + '" stroke="var(--ink-2)" stroke-width="1.5"/>';
      s += '<line x1="' + (cx - bw / 4) + '" x2="' + (cx + bw / 4) + '" y1="' + yAt(g.max) + '" y2="' + yAt(g.max) + '" stroke="var(--ink-2)" stroke-width="1.5"/>';
      s += '<line x1="' + (cx - bw / 4) + '" x2="' + (cx + bw / 4) + '" y1="' + yAt(g.min) + '" y2="' + yAt(g.min) + '" stroke="var(--ink-2)" stroke-width="1.5"/>';
      s += '<rect x="' + (cx - bw / 2) + '" y="' + yAt(g.q3) + '" width="' + bw + '" height="' + Math.max(1, yAt(g.q1) - yAt(g.q3)) + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>';
      s += '<line x1="' + (cx - bw / 2) + '" x2="' + (cx + bw / 2) + '" y1="' + yAt(g.med) + '" y2="' + yAt(g.med) + '" stroke="var(--accent)" stroke-width="3"/>';
      s += '<text x="' + (cx + bw / 2 + 8) + '" y="' + (yAt(g.med) + 4) + '" font-size="12" fill="var(--ink)">' + fmt(g.med) + '</text>';
      s += '<text x="' + cx + '" y="' + (T + ph + 22) + '" text-anchor="middle" fill="var(--ink-2)">' + esc(g.label) + '</text></g>';
    });
    s += '<text x="' + (L + pw / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="12" fill="var(--ink-2)">' + esc(spec.xLabel) + ' — numbers beside boxes are medians</text>';
    return chartFrame(spec, W, H, s);
  }

  /* Economics diagram: straight or smooth curves in data coordinates, labelled points, arrows.
     { type: 'diagram', title, note?, xLabel, yLabel, x: [min, max], y: [min, max],
       xTicks?: [[v, 'label']], yTicks?: [[v, 'label']],
       lines: [{ pts: [[x, y], ...], label?, style?, dash?, at?: 'end'|'start', dx?, dy? }]  (3+ pts = smooth curve)
       points?: [{ x, y, label, guide?, dx?, dy? }], arrows?: [{ from: [x, y], to: [x, y] }],
       texts?: [{ x, y, text, style?, anchor? }] } */
  const DSTYLE = { accent: 'var(--accent)', ref: 'var(--ink-2)', ink: 'var(--ink)', bad: 'var(--bad)', t0: 'var(--t0)', t1: 'var(--t1)', t2: 'var(--t2)', t3: 'var(--t3)' };
  function diagramChart(spec) {
    const W = 720, H = spec.note ? 430 : 410, L = 70, R = 130, T = spec.note ? 76 : 60, B = 58;
    const pw = W - L - R, ph = H - T - B, xr = spec.x, yr = spec.y;
    const X = v => L + (v - xr[0]) / (xr[1] - xr[0]) * pw;
    const Y = v => T + (1 - (v - yr[0]) / (yr[1] - yr[0])) * ph;
    const col = st => DSTYLE[st || 'accent'] || st;
    let s = '<defs><marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink-2)"/></marker></defs>';
    s += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>';
    s += '<line x1="' + L + '" y1="' + (T + ph) + '" x2="' + (L + pw) + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>';
    (spec.xTicks || []).forEach(t => { s += '<text x="' + X(t[0]) + '" y="' + (T + ph + 18) + '" text-anchor="middle" font-size="12" fill="var(--ink-2)">' + esc(String(t[1])) + '</text>'; });
    (spec.yTicks || []).forEach(t => { s += '<text x="' + (L - 8) + '" y="' + (Y(t[0]) + 4) + '" text-anchor="end" font-size="12" fill="var(--ink-2)">' + esc(String(t[1])) + '</text>'; });
    s += '<text x="' + (L + pw / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="13" fill="var(--ink-2)">' + esc(spec.xLabel || '') + '</text>';
    s += '<text x="' + L + '" y="' + (T - 12) + '" font-size="13" fill="var(--ink-2)">' + esc(spec.yLabel || '') + '</text>';
    function path(pts) {
      const P = pts.map(p => [X(p[0]), Y(p[1])]);
      if (P.length < 3) return 'M' + P[0][0] + ' ' + P[0][1] + 'L' + P[1][0] + ' ' + P[1][1];
      let d = 'M' + P[0][0] + ' ' + P[0][1];
      for (let i = 0; i < P.length - 1; i++) {
        const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
        d += 'C' + (p1[0] + (p2[0] - p0[0]) / 6) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6) + ',' + (p2[0] - (p3[0] - p1[0]) / 6) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6) + ',' + p2[0] + ' ' + p2[1];
      }
      return d;
    }
    (spec.lines || []).forEach(ln => {
      const c = col(ln.style);
      s += '<path d="' + path(ln.pts) + '" fill="none" stroke="' + c + '" stroke-width="2.5"' + (ln.dash ? ' stroke-dasharray="7 5"' : '') + '/>';
      if (ln.label) {
        const e = ln.at === 'start' ? ln.pts[0] : ln.pts[ln.pts.length - 1];
        s += '<text x="' + (X(e[0]) + (ln.dx === undefined ? 6 : ln.dx)) + '" y="' + (Y(e[1]) + (ln.dy === undefined ? 4 : ln.dy)) + '" font-size="13" font-weight="700" fill="' + c + '">' + esc(ln.label) + '</text>';
      }
    });
    (spec.arrows || []).forEach(a => {
      s += '<line x1="' + X(a.from[0]) + '" y1="' + Y(a.from[1]) + '" x2="' + X(a.to[0]) + '" y2="' + Y(a.to[1]) + '" stroke="var(--ink-2)" stroke-width="1.6" marker-end="url(#dg-arrow)"/>';
    });
    (spec.points || []).forEach(p => {
      if (p.guide) {
        s += '<line x1="' + X(p.x) + '" y1="' + Y(p.y) + '" x2="' + X(p.x) + '" y2="' + (T + ph) + '" stroke="var(--ink-2)" stroke-dasharray="3 4"/>';
        s += '<line x1="' + L + '" y1="' + Y(p.y) + '" x2="' + X(p.x) + '" y2="' + Y(p.y) + '" stroke="var(--ink-2)" stroke-dasharray="3 4"/>';
      }
      s += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="5" fill="var(--ink)"/>';
      if (p.label) s += '<text x="' + (X(p.x) + (p.dx === undefined ? 8 : p.dx)) + '" y="' + (Y(p.y) + (p.dy === undefined ? -8 : p.dy)) + '" font-size="14" font-weight="700" fill="var(--ink)">' + esc(p.label) + '</text>';
    });
    (spec.texts || []).forEach(t => {
      s += '<text x="' + X(t.x) + '" y="' + Y(t.y) + '" font-size="12" fill="' + col(t.style || 'ref') + '"' + (t.anchor ? ' text-anchor="' + t.anchor + '"' : '') + '>' + esc(t.text) + '</text>';
    });
    return chartFrame(spec, W, H, s);
  }

  function renderChart(spec) {
    if (!spec) return '';
    if (spec.type === 'diagram') {
      /* The note goes in an HTML caption so it wraps on narrow screens. */
      const bare = Object.assign({}, spec, { note: '' });
      return '<figure class="chart dg">' + diagramChart(bare) + (spec.note ? '<figcaption class="dg-note">' + esc(spec.note) + '</figcaption>' : '') + '</figure>';
    }
    const svg = spec.type === 'line' ? lineChart(spec) : spec.type === 'hist' ? histChart(spec) : boxChart(spec);
    return '<figure class="chart">' + svg + '</figure>';
  }

  /* Question stem: text, optional code block, optional chart. */
  function isMulti(q) { return Array.isArray(q.answer); }
  /* Scoring used on the midterm: select-all questions give partial credit for a subset of the
     correct options, but any incorrect selection scores 0. Single-answer questions are 0 or 1. */
  function credit(q, chosen) {
    if (!isMulti(q)) return chosen === q.answer ? 1 : 0;
    const picked = Array.isArray(chosen) ? chosen : [];
    if (!picked.length) return 0;
    if (picked.some(i => q.answer.indexOf(i) < 0)) return 0;
    return picked.length / q.answer.length;
  }
  function fmtCredit(c) { return c === 1 ? '1' : c === 0 ? '0' : String(Math.round(c * 100) / 100); }

  function stemHTML(q) {
    let h = isMulti(q) ? '<div class="saa-badge">Select all that apply</div>' : '';
    h += q.ctx ? '<div class="q-context">' + md(q.ctx) + '</div>' : '';
    h += '<div class="q-text">' + md(q.q) + '</div>';
    if (q.code) h += '<pre><code>' + esc(q.code) + '</code></pre>';
    if (q.chart) h += renderChart(q.chart);
    return h;
  }

  const KIND_LABEL = { concept: 'Concept', calc: 'Calculation', code: 'Code reading', graph: 'Graph reading' };

  /* ---------- Header, nav and theme ---------- */
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  }
  applyTheme(themeStore.get());

  function currentTheme() {
    const set = document.documentElement.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function buildHeader() {
    const host = document.getElementById('site-header');
    if (!host) return;
    const page = document.body.getAttribute('data-page');
    const links = PAGES.map(p => '<a href="' + p[0] + '"' + (p[2] === page ? ' aria-current="page"' : '') + '>' + p[1] + '</a>').join('');
    host.className = 'site-header';
    const sw = EXAMS.length > 1 || !EXAM
      ? '<nav class="exam-switch" aria-label="Exam">' + EXAMS.map(e =>
          '<a href="' + ROOT + e.id + '/index.html"' + (e.id === EXAM ? ' aria-current="true"' : '') + '>' + esc(e.label) + '</a>').join('') + '</nav>'
      : '';
    host.innerHTML = '<div class="inner">' +
      '<a class="brand" href="' + ROOT + 'index.html"><span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></span>' + esc(COURSE.code) + '</a>' +
      sw +
      (links ? '<nav class="site-nav" aria-label="Main">' + links + '</nav>' : '') +
      '<button class="theme-toggle" type="button"></button></div>';
    const btn = host.querySelector('.theme-toggle');
    const label = () => { const t = currentTheme() === 'dark' ? 'Light' : 'Dark'; btn.innerHTML = t + '<span class="tt-long"> mode</span>'; btn.setAttribute('aria-label', 'Switch to ' + t.toLowerCase() + ' mode'); };
    label();
    btn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next); themeStore.set(next); label();
    });
  }

  /* Page titles: a page's own <title> ("Quizzes") becomes "Quizzes — CIS*3090 Midterm 1 Study". */
  function fixTitle() {
    const t = document.title || '';
    if (t.indexOf(' — ') >= 0 || t.indexOf(COURSE.code) >= 0) return;
    const suffix = COURSE.code + (C ? ' ' + C.label : '') + ' Study';
    document.title = t ? t + ' — ' + suffix : suffix;
  }
  fixTitle();

  function daysUntil(date, now) {
    const ms = new Date(date).getTime() - (now || new Date()).getTime();
    return Math.ceil(ms / 86400000);
  }
  function daysUntilExam(now) { return C ? daysUntil(C.date, now) : NaN; }
  /* "Thursday, November 26" from the exam's date, in the exam's own time zone offset. */
  function dateText(e) {
    if (e.dateText) return e.dateText;
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(e.date);
    const d = m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12)) : new Date(e.date);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
  }
  function countdownHTML(d) {
    if (d > 1) return '<strong>' + d + '</strong> days to go.';
    if (d === 1) return '<strong>Tomorrow.</strong> Review the cheat sheet and sleep.';
    if (d === 0) return '<strong>Today.</strong> Good luck.';
    return 'The exam date has passed.';
  }

  /* Practice-exam settings with defaults. */
  const EXAM_SETTINGS = C ? {
    questions: C.questions || 50,
    minutes: C.minutes || 60
  } : null;

  document.addEventListener('DOMContentLoaded', buildHeader);

  window.Study = {
    COURSE, EXAMS, examById, EXAM, CFG: C, ROOT, EXAM_SETTINGS, hasReview,
    TOPICS, TOPIC_ORDER, store, storeFor, esc, md, tex, shuffle, optionOrder, renderChart, stemHTML, KIND_LABEL,
    daysUntil, daysUntilExam, dateText, countdownHTML, EXAM_DATE, isMulti, credit, fmtCredit
  };
})();
