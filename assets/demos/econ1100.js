/* ECON*1100 demos (final): value added, fixed-basket CPI, rule of 70, loanable funds and crowding out,
   the per-worker production function, the Keynesian cross, AD–AS adjustment, the deposit multiplier,
   the Taylor rule and the Phillips curve with expectations.
   Needs assets/demokit.js loaded first. Every number shown is computed from the formulas on the Read page. */
(function () {
  'use strict';
  const K = window.DemoKit;
  const { shell, modes, transport, slider, svg, txt } = K;

  const r2 = v => Math.round(v * 100) / 100;
  const r1 = v => Math.round(v * 10) / 10;
  const money = v => '$' + Math.round(v).toLocaleString('en-CA');
  const money2 = v => '$' + v.toFixed(2);
  /* Text with \\( LaTeX \\) math, rendered by KaTeX through Study.md (falls back to plain text). */
  const M = t => (window.Study && window.Study.md) ? window.Study.md(t) : t;
  const say = (el, t) => { el.innerHTML = M(t); };
  const num = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');   // 1800 -> 1{,}800 for LaTeX
  const neg = v => v < 0 ? '(' + v + ')' : String(v);

  /* A plot frame: data box [x0,x1]×[y0,y1] mapped into the SVG. Returns helpers. */
  function frame(W, H, xr, yr, pad) {
    const L = pad.L, R = pad.R, T = pad.T, B = pad.B, pw = W - L - R, ph = H - T - B;
    const X = x => L + (x - xr[0]) / (xr[1] - xr[0]) * pw;
    const Y = y => T + (1 - (y - yr[0]) / (yr[1] - yr[0])) * ph;
    function axes(xl, yl, xt, yt) {
      let b = '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>' +
        '<line x1="' + L + '" y1="' + (T + ph) + '" x2="' + (L + pw) + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>';
      (xt || []).forEach(v => { b += txt(X(v), T + ph + 16, String(v), 'text-anchor="middle" font-size="11" fill="var(--ink-2)"'); });
      (yt || []).forEach(v => { b += '<line x1="' + L + '" x2="' + (L + pw) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--chart-grid)"/>' + txt(L - 6, Y(v) + 4, String(v), 'text-anchor="end" font-size="11" fill="var(--ink-2)"'); });
      b += txt(L + pw / 2, H - 4, xl, 'text-anchor="middle" font-size="12" fill="var(--ink-2)"');
      b += txt(L, T - 8, yl, 'font-size="12" fill="var(--ink-2)"');
      return b;
    }
    function line(x1, y1, x2, y2, stroke, extra) {
      return '<line x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="' + stroke + '" stroke-width="2.5"' + (extra || '') + '/>';
    }
    function dot(x, y, label, color, dx, dy) {
      return '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5" fill="' + (color || 'var(--ink)') + '"/>' +
        (label ? txt(X(x) + (dx === undefined ? 8 : dx), Y(y) + (dy === undefined ? -8 : dy), label, 'font-size="13" font-weight="700" fill="var(--ink)"') : '');
    }
    function guide(x, y) {
      return '<line x1="' + X(x) + '" y1="' + Y(y) + '" x2="' + X(x) + '" y2="' + (T + ph) + '" stroke="var(--ink-2)" stroke-dasharray="3 4"/>' +
        '<line x1="' + L + '" y1="' + Y(y) + '" x2="' + X(x) + '" y2="' + Y(y) + '" stroke="var(--ink-2)" stroke-dasharray="3 4"/>';
    }
    return { X, Y, axes, line, dot, guide, L, R, T, B, pw, ph };
  }
  const label = (f, x, y, s, color, anchor) => txt(f.X(x), f.Y(y), s, 'font-size="12" font-weight="700" fill="' + color + '"' + (anchor ? ' text-anchor="' + anchor + '"' : ''));

  /* =====================================================================
     1. Value added through the stages of production
     ===================================================================== */
  function valueadded(root) {
    const ui = shell(root, 'Value added, stage by stage', 'Step through the production chain. GDP counts each stage\'s value added, not every sale.');
    const CHAINS = {
      car: { name: 'Car (Set 1 Q12)', stages: [['Steel mill', 10000], ['Car manufacturer', 18000], ['Dealer', 25000]], fmt: money },
      bread: { name: 'Loaf of bread', stages: [['Farmer (wheat)', 0.2], ['Miller (flour)', 0.5], ['Baker (bread)', 1.5], ['Grocer (retail)', 2.0]], fmt: money2 }
    };
    let mode = 'car', k = 0;
    function render() {
      const C = CHAINS[mode], st = C.stages, n = st.length, W = 680, H = 56 + n * 38, max = st[n - 1][1];
      const bx = 150, bw = 300, rowH = 38;
      let b = '', sales = 0, va = 0, line = '';
      for (let i = 0; i < n; i++) {
        const y = 16 + i * rowH, price = st[i][1], prev = i ? st[i - 1][1] : 0, shown = i < k;
        b += txt(bx - 10, y + 22, st[i][0], 'text-anchor="end" font-size="13" fill="var(--ink)"');
        b += '<rect x="' + bx + '" y="' + (y + 6) + '" width="' + bw + '" height="24" rx="4" fill="none" stroke="var(--rule)"/>';
        if (shown) {
          sales += price; va += price - prev;
          if (prev) b += '<rect x="' + bx + '" y="' + (y + 6) + '" width="' + (bw * prev / max) + '" height="24" rx="4" fill="var(--chart-muted)" fill-opacity="0.45"/>';
          b += '<rect x="' + (bx + bw * prev / max) + '" y="' + (y + 6) + '" width="' + (bw * (price - prev) / max) + '" height="24" rx="4" fill="' + K.tc(i) + '"/>';
          b += txt(bx + bw + 10, y + 23, 'sells ' + C.fmt(price) + ', adds ' + C.fmt(price - prev), 'font-size="12" fill="var(--ink)"');
          if (i === k - 1) line = st[i][0] + ' sells for ' + C.fmt(price) + (prev ? ' after buying ' + C.fmt(prev) + ' of inputs, so its value added is ' + C.fmt(price - prev) + '. ' : ', with no purchased inputs: value added ' + C.fmt(price) + '. ');
        }
      }
      const y = 24 + n * rowH;
      b += txt(bx, y, 'Sum of value added: ' + C.fmt(va), 'font-size="14" font-weight="700" fill="var(--accent)"');
      b += txt(bx + 230, y, 'Sum of all sales: ' + C.fmt(sales), 'font-size="14" font-weight="700" fill="var(--bad)"');
      b += txt(bx, y + 22, 'Grey = inputs bought from the stage before (already counted). Colour = this stage\'s value added.', 'font-size="11" fill="var(--ink-2)"');
      ui.stage.innerHTML = svg(W, H, b, 'Value added by stage of production');
      ui.readout.textContent = k === 0 ? 'Press Step to add the first stage of production.' :
        line + (k === n ? 'Done: value added sums to ' + C.fmt(va) + ', the final good\'s price. Adding every sale gives ' + C.fmt(sales) + ', which counts the inputs more than once.' : 'Running total of value added: ' + C.fmt(va) + '.');
    }
    function step() { if (k >= CHAINS[mode].stages.length) return false; k++; render(); return k < CHAINS[mode].stages.length; }
    modes(ui.modes, Object.keys(CHAINS).map(m => [m, CHAINS[m].name]), mode, m => { mode = m; ctl.stop(); k = 0; render(); });
    const ctl = transport(ui.controls, step, () => { k = 0; render(); }, 1000);
    render();
  }

  /* =====================================================================
     2. Fixed-basket CPI
     ===================================================================== */
  function cpi(root) {
    const ui = shell(root, 'Building a fixed-basket CPI', 'Set 1 Q39\'s basket: 100 kg of meat and 200 kg of potatoes, base prices $10 and $2. Move this year\'s prices.');
    let pm = 12, pp = 3;
    const QM = 100, QP = 200, BM = 10, BP = 2, base = QM * BM + QP * BP;
    function render() {
      const now = QM * pm + QP * pp, idx = now / base * 100, wrong = (120 * pm + 180 * pp) / base * 100;
      const W = 680, H = 170;
      let b = '';
      const bar = (y, lab, v, color) => {
        const w = Math.min(420, v / 2600 * 420);
        return txt(10, y + 18, lab, 'font-size="13" fill="var(--ink)"') +
          '<rect x="230" y="' + y + '" width="' + w + '" height="26" rx="4" fill="' + color + '"/>' +
          txt(240 + w, y + 18, money(v), 'font-size="13" font-weight="700" fill="var(--ink)"');
      };
      b += bar(14, 'Base basket at base prices', base, 'var(--chart-muted)');
      b += bar(52, 'Same basket at this year\'s prices', now, 'var(--accent)');
      b += txt(10, 120, 'CPI = ' + r2(idx), 'font-size="16" font-weight="700" fill="var(--accent)"');
      b += txt(10, 148, 'Wrong: putting this year\'s quantities (120 meat, 180 potatoes) in the numerator gives ' + r2(wrong), 'font-size="12" fill="var(--bad)"');
      ui.stage.innerHTML = svg(W, H, b, 'Fixed basket CPI calculation');
      say(ui.readout, '\\(\\text{CPI} = \\dfrac{100 \\times ' + pm + ' + 200 \\times ' + pp + '}{100 \\times 10 + 200 \\times 2} \\times 100 = \\dfrac{' + num(now) + '}{' + num(base) + '} \\times 100 = ' + r2(idx) + '\\). ' +
        'The basket costs ' + r1(Math.abs(idx - 100)) + '% ' + (idx >= 100 ? 'more' : 'less') + ' than in the base year. The quantities never change: that\'s why it ignores substitution.');
    }
    slider(ui.controls, 'Meat $/kg', 6, 18, pm, v => { pm = v; render(); }, v => '$' + v);
    slider(ui.controls, 'Potatoes $/kg', 1, 6, pp, v => { pp = v; render(); }, v => '$' + v);
    render();
  }

  /* =====================================================================
     3. Compounding and the rule of 70
     ===================================================================== */
  function rule70(root) {
    const ui = shell(root, 'Compound growth and the rule of 70', 'Real GDP per person starts at 100. Pick a growth rate and see how long it takes to double.');
    let g2 = 4; // growth = g2 / 2 percent
    function render() {
      const g = g2 / 2, W = 680, H = 280, f = frame(W, H, [0, 70], [0, 800], { L: 50, R: 30, T: 24, B: 36 });
      const exact = Math.log(2) / Math.log(1 + g / 100), approx = 70 / g;
      let b = f.axes('years', 'real GDP per person', [0, 10, 20, 30, 40, 50, 60, 70], [0, 200, 400, 600, 800]);
      let d = '';
      for (let t = 0; t <= 70; t++) { const v = Math.min(800, 100 * Math.pow(1 + g / 100, t)); d += (t ? 'L' : 'M') + f.X(t) + ' ' + f.Y(v); }
      b += '<path d="' + d + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
      b += '<line x1="' + f.X(0) + '" x2="' + f.X(70) + '" y1="' + f.Y(200) + '" y2="' + f.Y(200) + '" stroke="var(--bad)" stroke-dasharray="4 4"/>';
      b += label(f, 70, 210, 'doubled (200)', 'var(--bad)', 'end');
      if (exact <= 70) b += f.dot(exact, 200, '', 'var(--accent)') + '<line x1="' + f.X(exact) + '" x2="' + f.X(exact) + '" y1="' + f.Y(200) + '" y2="' + f.Y(0) + '" stroke="var(--accent)" stroke-dasharray="3 4"/>';
      const at35 = 100 * Math.pow(1 + g / 100, 35);
      ui.stage.innerHTML = svg(W, H, b, 'Compound growth curve');
      const gd = String(+(g / 100).toFixed(4));
      say(ui.readout, 'At ' + g + '% a year: rule of 70 gives \\(\\dfrac{70}{' + g + '} = ' + r1(approx) + '\\) years to double; exactly, \\(\\dfrac{\\ln 2}{\\ln(1 + ' + gd + ')} = ' + r1(exact) + '\\) years. ' +
        'After 35 years income is \\((1 + ' + gd + ')^{35} = ' + r1(at35 / 100) + '\\) times its starting level.');
    }
    slider(ui.controls, 'Growth rate', 1, 20, g2, v => { g2 = v; render(); }, v => (v / 2) + '%');
    render();
  }

  /* =====================================================================
     4. Loanable funds: deficits, saving and investment
     ===================================================================== */
  function loanable(root) {
    const ui = shell(root, 'The loanable funds market', M('Supply: \\(r = 1 + 0.05Q\\). Demand: \\(r = 9 - 0.05Q\\) (\\(r\\) in %, \\(Q\\) in $ billions). Pick a shock, then Step.'));
    const SH = {
      deficit: { name: 'Budget deficit rises', sShift: -20, dShift: 0, why: 'A bigger deficit lowers public saving, so national saving (supply) shifts left by $20 billion.' },
      saving: { name: 'Households save more', sShift: 20, dShift: 0, why: 'More private saving shifts supply right by $20 billion.' },
      boom: { name: 'Firms more optimistic', sShift: 0, dShift: 20, why: 'Higher expected profits shift investment demand right by $20 billion.' }
    };
    let mode = 'deficit', k = 0;
    const eq = (s, d) => { const Q = (8 + 0.05 * s + 0.05 * d) / 0.1; return { Q: Q, r: 1 + 0.05 * (Q - s) }; };
    function render() {
      const S = SH[mode], W = 680, H = 290, f = frame(W, H, [0, 160], [0, 10], { L: 50, R: 120, T: 24, B: 36 });
      let b = f.axes('quantity of loanable funds ($ billions)', 'real interest rate (%)', [0, 40, 80, 120, 160], [0, 2, 4, 6, 8, 10]);
      const supply = s => { const x0 = Math.max(0, s), x1 = Math.min(160, s + 180); return f.line(x0, 1 + 0.05 * (x0 - s), x1, 1 + 0.05 * (x1 - s), 'var(--t0)'); };
      const demand = d => { const x0 = Math.max(0, d - 20), x1 = Math.min(160, d + 180); return f.line(x0, 9 - 0.05 * (x0 - d), x1, 9 - 0.05 * (x1 - d), 'var(--t2)'); };
      const e0 = eq(0, 0), e1 = eq(S.sShift, S.dShift);
      b += supply(0) + demand(0);
      const sLab = (sh, name) => txt(f.X(160) + 6, f.Y(1 + 0.05 * (160 - sh)) + 4, name, 'font-size="12" font-weight="700" fill="var(--t0)"');
      const dLab = (sh, name) => txt(f.X(160) + 6, f.Y(9 - 0.05 * (160 - sh)) + 4, name, 'font-size="12" font-weight="700" fill="var(--t2)"');
      b += sLab(0, 'S₁') + dLab(0, 'D₁');
      if (k >= 1) {
        if (S.sShift) { b += supply(S.sShift).replace('stroke-width="2.5"', 'stroke-width="2.5" stroke-dasharray="7 5"'); b += sLab(S.sShift, 'S₂'); }
        if (S.dShift) { b += demand(S.dShift).replace('stroke-width="2.5"', 'stroke-width="2.5" stroke-dasharray="7 5"'); b += dLab(S.dShift, 'D₂'); }
      }
      b += f.guide(e0.Q, e0.r) + f.dot(e0.Q, e0.r, 'A');
      if (k >= 2) b += f.guide(e1.Q, e1.r) + f.dot(e1.Q, e1.r, 'B', 'var(--accent)', 8, 18);
      ui.stage.innerHTML = svg(W, H, b, 'Loanable funds supply and demand');
      const dir = e1.r > e0.r ? 'rises' : 'falls', qdir = e1.Q > e0.Q ? 'rises' : 'falls';
      ui.readout.textContent = k === 0 ? 'A: equilibrium at r = ' + r2(e0.r) + '% and $' + r1(e0.Q) + ' billion of saving and investment. Press Step.' :
        k === 1 ? S.why + ' At the old rate of ' + r2(e0.r) + '% there is now a ' + (S.sShift < 0 || S.dShift > 0 ? 'shortage' : 'surplus') + ' of funds.' :
        'B: the real interest rate ' + dir + ' to ' + r2(e1.r) + '% and the quantity of funds (investment) ' + qdir + ' to $' + r1(e1.Q) + ' billion.' +
        (mode === 'deficit' ? ' Private investment fell by $' + r1(e0.Q - e1.Q) + ' billion: crowding out.' : '');
    }
    function step() { if (k >= 2) return false; k++; render(); return k < 2; }
    modes(ui.modes, Object.keys(SH).map(m => [m, SH[m].name]), mode, m => { mode = m; ctl.stop(); k = 0; render(); });
    const ctl = transport(ui.controls, step, () => { k = 0; render(); }, 1300);
    render();
  }

  /* =====================================================================
     5. Per-worker production function and diminishing returns
     ===================================================================== */
  function prodfn(root) {
    const ui = shell(root, 'Diminishing returns to capital', M('Illustrative function: \\(\\dfrac{Y}{L} = A \\times 30\\sqrt{\\dfrac{K}{L}}\\). Step adds $25 of capital per hour each time.'));
    let k = 0, tech = 'base';
    const KS = [25, 50, 75, 100, 125, 150];
    const y = (kk, A) => A * 30 * Math.sqrt(kk);
    function render() {
      const A = tech === 'base' ? 1 : 1.25, W = 680, H = 290, f = frame(W, H, [0, 175], [0, 500], { L: 54, R: 150, T: 24, B: 36 });
      let b = f.axes('real capital per hour worked ($)', 'real GDP per hour ($)', [0, 25, 50, 75, 100, 125, 150, 175], [0, 100, 200, 300, 400, 500]);
      const path = Aa => { let d = ''; for (let x = 0; x <= 175; x += 2.5) d += (x ? 'L' : 'M') + f.X(x) + ' ' + f.Y(y(x, Aa)); return d; };
      b += '<path d="' + path(1) + '" fill="none" stroke="var(--t0)" stroke-width="2.5"/>' + label(f, 175, y(175, 1) - 22, 'Production function 1', 'var(--t0)');
      if (A > 1) b += '<path d="' + path(A) + '" fill="none" stroke="var(--t1)" stroke-width="2.5"/>' + label(f, 175, y(175, A) + 8, 'Production function 2', 'var(--t1)');
      let msg = '';
      for (let i = 0; i <= k && i < KS.length; i++) {
        const kk = KS[i], yy = y(kk, A);
        b += f.dot(kk, yy, i === k ? '' : '', i === k ? 'var(--accent)' : 'var(--ink-2)');
        if (i > 0) {
          const k0 = KS[i - 1], y0 = y(k0, A);
          b += '<line x1="' + f.X(k0) + '" y1="' + f.Y(y0) + '" x2="' + f.X(kk) + '" y2="' + f.Y(y0) + '" stroke="var(--ink-2)" stroke-dasharray="3 3"/>';
          b += '<line x1="' + f.X(kk) + '" y1="' + f.Y(y0) + '" x2="' + f.X(kk) + '" y2="' + f.Y(yy) + '" stroke="var(--bad)" stroke-width="3"/>';
          b += txt(f.X(kk) + 5, (f.Y(y0) + f.Y(yy)) / 2 + 4, '+' + r1(yy - y0), 'font-size="11" font-weight="700" fill="var(--bad)"');
          if (i === k) {
            const prevGain = i > 1 ? y(KS[i - 1], A) - y(KS[i - 2], A) : null;
            msg = 'Capital per hour $' + k0 + ' → $' + kk + ': output per hour $' + r1(y0) + ' → $' + r1(yy) + ' (+$' + r1(yy - y0) + ')' +
              (prevGain !== null ? ', less than the previous +$' + r1(prevGain) + '. Same $25 of capital, smaller gain: diminishing returns.' : '.');
          }
        }
      }
      ui.stage.innerHTML = svg(W, H, b, 'Per-worker production function');
      ui.readout.textContent = k === 0 ? 'Start at $25 of capital per hour: output per hour $' + r1(y(25, A)) + '. Press Step to add capital.' +
        (A > 1 ? ' Technology is 25% better, so every point sits higher than on production function 1.' : '') : msg +
        (A > 1 ? ' Better technology shifted the whole curve up.' : '');
    }
    function step() { if (k >= KS.length - 1) return false; k++; render(); return k < KS.length - 1; }
    modes(ui.modes, [['base', 'Technology fixed'], ['tech', 'Technology improves']], tech, m => { tech = m; render(); });
    transport(ui.controls, step, () => { k = 0; render(); }, 1100);
    render();
  }

  /* =====================================================================
     6. The Keynesian cross and the multiplier
     ===================================================================== */
  function cross(root) {
    const ui = shell(root, 'The Keynesian cross', M('\\(AE = A + MPC \\times Y\\), where \\(A\\) is autonomous spending. Potential GDP is $1,000 billion. Move the sliders, or test a GDP level.'));
    let mpc = 75, A = 250, test = 600;
    function render() {
      const m = mpc / 100, Y = A / (1 - m), W = 680, H = 320, f = frame(W, H, [0, 2000], [0, 2000], { L: 56, R: 150, T: 24, B: 36 });
      let b = f.axes('real GDP, Y ($ billions)', 'planned aggregate expenditure ($ billions)', [0, 500, 1000, 1500, 2000], [0, 500, 1000, 1500, 2000]);
      b += f.line(0, 0, 2000, 2000, 'var(--ink-2)', ' stroke-dasharray="6 5"') + label(f, 1900, 1990, '45° line (AE = Y)', 'var(--ink-2)', 'end');
      const xEnd = Math.min(2000, (2000 - A) / m);
      b += f.line(0, A, xEnd, A + m * xEnd, 'var(--accent)') + label(f, xEnd, A + m * xEnd - 70, 'AE', 'var(--accent)');
      b += '<line x1="' + f.X(1000) + '" x2="' + f.X(1000) + '" y1="' + f.Y(0) + '" y2="' + f.Y(2000) + '" stroke="var(--t1)" stroke-dasharray="2 4"/>' + label(f, 1000, 1950, 'potential', 'var(--t1)', 'middle');
      if (Y <= 2000) b += f.guide(Y, Y) + f.dot(Y, Y, 'E', 'var(--accent)', 8, 18);
      const ae = A + m * test;
      b += '<line x1="' + f.X(test) + '" x2="' + f.X(test) + '" y1="' + f.Y(Math.min(test, ae)) + '" y2="' + f.Y(Math.max(test, ae)) + '" stroke="var(--bad)" stroke-width="3"/>';
      b += f.dot(test, ae, '', 'var(--bad)') + f.dot(test, test, '', 'var(--bad)');
      ui.stage.innerHTML = svg(W, H, b, 'Keynesian cross diagram');
      const gap = Y - 1000, inv = test - ae;
      say(ui.readout, '\\(k = \\dfrac{1}{1 - ' + r2(m) + '} = ' + r2(1 / (1 - m)) + '\\). Equilibrium \\(Y = \\dfrac{' + A + '}{1 - ' + r2(m) + '} = ' + num(Y) + '\\) billion dollars' +
        (Math.abs(gap) < 0.5 ? ', exactly potential. ' : gap < 0 ? ', a recessionary gap of $' + Math.round(-gap) + ' billion. ' : ', an inflationary gap of $' + Math.round(gap) + ' billion. ') +
        'At Y = $' + test + ' billion, planned AE = $' + Math.round(ae) + ' billion, so ' +
        (Math.abs(inv) < 0.5 ? 'inventories are as planned.' : inv < 0 ? '\\(AE > Y\\): inventories fall by $' + Math.round(-inv) + ' billion and firms raise output.' : '\\(AE < Y\\): inventories pile up by $' + Math.round(inv) + ' billion and firms cut output.'));
    }
    slider(ui.controls, 'MPC', 10, 16, mpc / 5, v => { mpc = v * 5; render(); }, v => String(v * 5 / 100));
    slider(ui.controls, 'Autonomous spending', 4, 16, A / 25, v => { A = v * 25; render(); }, v => '$' + v * 25 + 'b');
    slider(ui.controls, 'Test GDP', 4, 36, test / 50, v => { test = v * 50; render(); }, v => '$' + v * 50 + 'b');
    render();
  }

  /* =====================================================================
     7. AD–AS: short run and automatic adjustment
     ===================================================================== */
  function adas(root) {
    const ui = shell(root, 'AD–AS: short run to long run', M('AD: \\(P = 200 - Y + \\text{shift}\\). SRAS: \\(P = Y + \\text{shift}\\). LRAS at potential \\(Y^{*} = 100\\). Pick a shock and Step.'));
    const SH = {
      fall: { name: 'Fall in AD', d: -20, s1: 0, s2: -20 },
      rise: { name: 'Rise in AD', d: 20, s1: 0, s2: 20 },
      supply: { name: 'Supply shock', d: 0, s1: 20, s2: 0 }
    };
    let mode = 'fall', k = 0;
    const eq = (d, s) => { const Yv = (200 + d - s) / 2; return { Y: Yv, P: Yv + s }; };
    function render() {
      const S = SH[mode], W = 680, H = 310, f = frame(W, H, [60, 140], [40, 160], { L: 50, R: 110, T: 24, B: 36 });
      let b = f.axes('real GDP (Y)', 'price level (P)', [60, 80, 100, 120, 140], [40, 70, 100, 130, 160]);
      b += f.line(100, 40, 100, 160, 'var(--ink)') + label(f, 100, 155, ' LRAS', 'var(--ink)');
      const ad = (d, dash) => { const x0 = Math.max(60, 40 + d), x1 = Math.min(140, 160 + d); return f.line(x0, 200 + d - x0, x1, 200 + d - x1, 'var(--t2)', dash ? ' stroke-dasharray="7 5"' : ''); };
      const as = (s, dash) => { const x0 = Math.max(60, 40 - s), x1 = Math.min(140, 160 - s); return f.line(x0, x0 + s, x1, x1 + s, 'var(--t0)', dash ? ' stroke-dasharray="7 5"' : ''); };
      const dNow = k >= 1 ? S.d : 0, sNow = k >= 3 ? S.s2 : (k >= 1 ? S.s1 : 0);
      b += ad(0, false) + label(f, 138, 200 - 138 + 4, 'AD₁', 'var(--t2)', 'end');
      b += as(0, false) + label(f, 138, 138 - 6, 'SRAS₁', 'var(--t0)', 'end');
      if (k >= 1 && S.d) b += ad(S.d, true) + label(f, Math.min(138, 138 + S.d), 200 + S.d - Math.min(138, 138 + S.d) + 4, 'AD₂', 'var(--t2)', 'end');
      if (k >= 1 && S.s1) b += as(S.s1, true) + label(f, 138 - S.s1, 138 - 6, 'SRAS₂', 'var(--t0)', 'end');
      if (k >= 3 && S.s2) b += as(S.s2, true) + label(f, Math.min(138, 138 - S.s2), Math.min(138, 138 - S.s2) + S.s2 - 6, 'SRAS₂', 'var(--t0)', 'end');
      const e0 = eq(0, 0), e1 = eq(S.d, S.s1), e2 = eq(dNow, sNow);
      b += f.dot(e0.Y, e0.P, 'A');
      if (k >= 2) b += f.guide(e1.Y, e1.P) + f.dot(e1.Y, e1.P, 'B', 'var(--accent)');
      if (k >= 4) b += f.dot(e2.Y, e2.P, 'C', 'var(--accent)');
      ui.stage.innerHTML = svg(W, H, b, 'AD AS diagram');
      const T = {
        fall: ['A: long-run equilibrium at Y = 100, P = 100.', 'Spending falls: AD shifts left to AD₂.', 'B: short-run equilibrium at Y = ' + e1.Y + ', P = ' + e1.P + '. Output is below potential: a recessionary gap; unemployment rises above the natural rate.', 'With output below potential, wages and other costs gradually fall, so SRAS shifts right to SRAS₂.', 'C: back at potential, Y = 100, but at a lower price level, P = ' + eq(S.d, S.s2).P + '. The demand shock had no long-run effect on real GDP.'],
        rise: ['A: long-run equilibrium at Y = 100, P = 100.', 'Spending rises: AD shifts right to AD₂.', 'B: short-run equilibrium at Y = ' + e1.Y + ', P = ' + e1.P + '. Output is above potential: an inflationary gap; unemployment falls below the natural rate.', 'With output above potential, workers and firms push up wages and costs, so SRAS shifts left to SRAS₂.', 'C: back at potential, Y = 100, at a higher price level, P = ' + eq(S.d, S.s2).P + '. Real GDP is unchanged in the long run.'],
        supply: ['A: long-run equilibrium at Y = 100, P = 100.', 'Input costs jump (an oil price spike): SRAS shifts left to SRAS₂.', 'B: Y = ' + e1.Y + ' and P = ' + e1.P + ': output falls and prices rise together, stagflation.', 'Without policy, unemployment above the natural rate gradually pushes costs back down: SRAS shifts back right.', 'C: back to Y = 100, P = 100. With no policy response, the recovery is slow and painful.']
      };
      ui.readout.textContent = T[mode][k];
    }
    function step() { if (k >= 4) return false; k++; render(); return k < 4; }
    modes(ui.modes, Object.keys(SH).map(m => [m, SH[m].name]), mode, m => { mode = m; ctl.stop(); k = 0; render(); });
    const ctl = transport(ui.controls, step, () => { k = 0; render(); }, 1400);
    render();
  }

  /* =====================================================================
     8. The deposit multiplier, bank by bank
     ===================================================================== */
  function deposits(root) {
    const ui = shell(root, 'Money creation bank by bank', '$10,000 of new reserves is deposited in Bank 1. Each bank keeps its desired reserves and lends the rest, which is redeposited.');
    let rr = 20, cash = 'none', k = 0;
    const N = 10;
    function rounds() {
      const r = rr / 100, c = cash === 'none' ? 0 : 0.1, out = [];
      let dep = 10000;
      for (let i = 0; i < N; i++) { const keep = r * dep, loan = dep - keep; out.push({ dep: dep, keep: keep, loan: loan }); dep = loan * (1 - c); }
      const limit = 10000 / (1 - (1 - r) * (1 - c));
      return { out: out, limit: limit };
    }
    function render() {
      const R = rounds(), W = 680, H = 260, max = 10000, bw = 52, gap = 12;
      let b = '', tot = 0;
      for (let i = 0; i < N; i++) {
        const x = 16 + i * (bw + gap), h = R.out[i].dep / max * 150, shown = i < k;
        if (shown) tot += R.out[i].dep;
        b += '<rect x="' + x + '" y="' + (180 - h) + '" width="' + bw + '" height="' + h + '" rx="4" fill="' + (shown ? 'var(--accent)' : 'none') + '" stroke="' + (shown ? 'var(--accent)' : 'var(--rule)') + '" stroke-dasharray="' + (shown ? '' : '3 3') + '"/>';
        if (shown) b += '<rect x="' + x + '" y="' + (180 - h) + '" width="' + bw + '" height="' + (R.out[i].keep / max * 150) + '" rx="4" fill="var(--t3)"/>';
        b += txt(x + bw / 2, 198, 'Bank ' + (i + 1), 'text-anchor="middle" font-size="11" fill="var(--ink-2)"');
        if (shown) b += txt(x + bw / 2, 174 - h, money(R.out[i].dep), 'text-anchor="middle" font-size="10" fill="var(--ink)"');
      }
      b += txt(16, 228, 'Total deposits so far: ' + money(tot), 'font-size="15" font-weight="700" fill="var(--accent)"');
      b += txt(300, 228, 'Limit: ' + money(R.limit), 'font-size="15" font-weight="700" fill="var(--ink)"');
      b += txt(16, 250, 'Gold = desired reserves kept; blue = the rest, lent out and redeposited at the next bank.', 'font-size="11" fill="var(--ink-2)"');
      ui.stage.innerHTML = svg(W, H, b, 'Deposits created at each bank');
      const c = cash !== 'none';
      if (k === 0) say(ui.readout, 'Desired reserve ratio ' + rr + '%. Simple deposit multiplier \\(= \\dfrac{1}{' + r2(rr / 100) + '} = ' + r2(100 / rr) + '\\), so the most deposits can grow is \\(' + r2(100 / rr) + ' \\times 10{,}000 = ' + num(10000 * 100 / rr) + '\\) dollars. Press Step.');
      else {
        const o = R.out[k - 1];
        say(ui.readout, 'Bank ' + k + ' receives ' + money(o.dep) + ', keeps ' + money(o.keep) + ' (' + rr + '%) and lends ' + money(o.loan) + '. ' +
          (c ? 'Borrowers hold 10% of each loan as cash, so only ' + money(o.loan * 0.9) + ' is redeposited. ' : '') +
          'Total so far ' + money(tot) + (c ? '; with the cash leak the total heads for ' + money(R.limit) + ', not ' + money(10000 * 100 / rr) + '.' : '; it approaches \\(\\dfrac{10{,}000}{' + r2(rr / 100) + '} = ' + num(R.limit) + '\\) dollars.'));
      }
    }
    function step() { if (k >= N) return false; k++; render(); return k < N; }
    modes(ui.modes, [['none', 'All loans redeposited'], ['leak', 'Borrowers keep 10% as cash']], cash, m => { cash = m; ctl.stop(); k = 0; render(); });
    slider(ui.controls, 'Desired reserve ratio', 2, 5, rr / 5, v => { rr = v * 5; ctl.stop(); k = 0; render(); }, v => v * 5 + '%');
    const ctl = transport(ui.controls, step, () => { k = 0; render(); }, 700);
    render();
  }

  /* =====================================================================
     9. The Taylor rule
     ===================================================================== */
  function taylor(root) {
    const ui = shell(root, 'The Taylor rule', M('\\(i = r^{*} + \\pi + \\dfrac{1}{2}(\\pi - \\pi^{*}) + \\dfrac{1}{2}(\\text{output gap \\%})\\), all in percent. Starts at Set 4 Q39\'s numbers.'));
    let rs = 0, inf = 9, tgt = 2, gap = 1;
    function render() {
      const parts = [['r*', rs, 'var(--chart-muted)'], ['inflation', inf, 'var(--t0)'], ['½ inflation gap', 0.5 * (inf - tgt), 'var(--t1)'], ['½ output gap', 0.5 * gap, 'var(--t2)']];
      const total = parts.reduce((s, p) => s + p[1], 0), W = 680, H = 170, sc = 24, x0 = 220;
      let b = '', x = x0;
      b += '<line x1="' + x0 + '" x2="' + x0 + '" y1="20" y2="120" stroke="var(--ink-2)"/>';
      parts.forEach((p, i) => {
        const y = 22 + i * 24, w = p[1] * sc;
        b += txt(x0 - 10, y + 14, p[0] + ' = ' + r2(p[1]), 'text-anchor="end" font-size="12" fill="var(--ink)"');
        b += '<rect x="' + (w >= 0 ? x : x + w) + '" y="' + y + '" width="' + Math.abs(w) + '" height="18" rx="3" fill="' + p[2] + '"/>';
        x += w;
      });
      b += txt(x0, 150, 'Target overnight rate = ' + r2(total) + '%', 'font-size="17" font-weight="700" fill="var(--accent)"');
      ui.stage.innerHTML = svg(W, H, b, 'Taylor rule components');
      say(ui.readout, '\\(i = ' + rs + ' + ' + inf + ' + \\dfrac{1}{2}(' + inf + ' - ' + tgt + ') + \\dfrac{1}{2}' + (gap < 0 ? '(' + gap + ')' : '(' + gap + ')') + ' = ' + r2(total) + '\\%\\). ' +
        (inf > tgt ? 'Inflation above target pushes the rate up. ' : inf < tgt ? 'Inflation below target pulls the rate down. ' : 'Inflation is on target. ') +
        (gap > 0 ? 'Output above potential pushes it up.' : gap < 0 ? 'Output below potential pulls it down.' : 'Output is at potential.'));
    }
    slider(ui.controls, 'r*', 0, 4, rs, v => { rs = v; render(); }, v => v + '%');
    slider(ui.controls, 'Inflation', 0, 12, inf, v => { inf = v; render(); }, v => v + '%');
    slider(ui.controls, 'Target', 1, 3, tgt, v => { tgt = v; render(); }, v => v + '%');
    slider(ui.controls, 'Output gap', -4, 4, gap, v => { gap = v; render(); }, v => v + '%');
    render();
  }

  /* =====================================================================
     10. Phillips curves and expectations
     ===================================================================== */
  function phillips(root) {
    const ui = shell(root, 'Phillips curves and expectations', M('Natural rate \\(u^{*} = 5\\%\\), inflation starts at 2%. SRPC: \\(\\pi = \\pi^{e} - (u - 5)\\); SRPC₁ has \\(\\pi^{e} = 2\\%\\), SRPC₂ has 4%.'));
    let mode = 'adaptive', k = 0;
    function render() {
      const W = 680, H = 300, f = frame(W, H, [1, 9], [0, 8], { L: 50, R: 100, T: 24, B: 36 });
      let b = f.axes('unemployment rate (%)', 'inflation rate (%)', [1, 3, 5, 7, 9], [0, 2, 4, 6, 8]);
      b += f.line(5, 0, 5, 8, 'var(--ink)') + label(f, 5, 7.6, ' LRPC', 'var(--ink)');
      const srpc = (pe, dash) => { const u1 = Math.min(9, pe + 5); return f.line(1, pe + 4, u1, pe + 4 - (u1 - 1), 'var(--t0)', dash ? ' stroke-dasharray="7 5"' : ''); };
      b += srpc(2, false) + label(f, 7.15, 0.2, 'SRPC₁', 'var(--t0)');
      const showC = mode === 'adaptive' ? k >= 3 : k >= 1;
      if (showC) b += srpc(4, true) + label(f, 8.0, 1.6, 'SRPC₂', 'var(--t0)');
      b += f.dot(5, 2, 'A');
      if (mode === 'adaptive' && k >= 1) b += f.dot(3, 4, 'B', 'var(--accent)');
      if (showC && (mode === 'rational' || k >= 3)) b += f.dot(5, 4, 'C', 'var(--accent)');
      ui.stage.innerHTML = svg(W, H, b, 'Phillips curve diagram');
      const AD = ['A: u = u* = 5%, inflation 2%, expected inflation 2%. Press Step.',
        'Unexpected expansion: inflation rises to 4% but workers still expect 2%, so real wages fall and firms hire. Move along SRPC₁ to B: u = 3%, inflation 4%.',
        'Workers notice inflation is 4%, not 2%. With adaptive expectations they revise expected inflation up and bargain for higher wages.',
        'SRPC shifts up to SRPC₂ (expected 4%). Unemployment returns to u* = 5% at C, directly above A: inflation is 4% for good, with no lasting fall in unemployment.'];
      const RA = ['A: u = u* = 5%, inflation 2%. Press Step.',
        'Rational expectations: the expansion is announced and believed, so expected inflation jumps to 4% at once. The SRPC shifts straight to SRPC₂ and the economy goes from A to C: higher inflation, no fall in unemployment.'];
      ui.readout.textContent = (mode === 'adaptive' ? AD : RA)[k];
    }
    function step() { const max = mode === 'adaptive' ? 3 : 1; if (k >= max) return false; k++; render(); return k < max; }
    modes(ui.modes, [['adaptive', 'Unexpected (adaptive)'], ['rational', 'Announced (rational)']], mode, m => { mode = m; ctl.stop(); k = 0; render(); });
    const ctl = transport(ui.controls, step, () => { k = 0; render(); }, 1600);
    render();
  }

  Object.assign(window.StudyDemos, { valueadded, cpi, rule70, loanable, prodfn, cross, adas, deposits, taylor, phillips });
})();
