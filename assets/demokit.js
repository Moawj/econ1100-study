/* Demo kit: shared building blocks for the interactive demos on Read pages, plus the registry.
   Course demo files in assets/demos/*.js register with  Object.assign(window.StudyDemos, { name: fn })
   and every <div class="demo" data-demo="name"></div> on the page is mounted on DOMContentLoaded.
   Load order on a Read page: common.js, demokit.js, then the demo files it uses.
   Motion only happens when the reader presses Play or Step. */
(function () {
  'use strict';
  const S = window.Study;
  const esc = S.esc;
  const T = ['var(--t0)', 'var(--t1)', 'var(--t2)', 'var(--t3)'];
  const tc = k => T[k % 4];

  /* ---------- shared building blocks ---------- */
  function shell(root, title, sub) {
    root.innerHTML =
      '<div class="demo-head"><span class="demo-title">' + esc(title) + '</span>' +
      (sub ? '<span class="demo-sub">' + sub + '</span>' : '') + '</div>' +
      '<div class="demo-modes"></div><div class="demo-stage"></div>' +
      '<div class="demo-controls"></div><p class="demo-readout" aria-live="polite"></p>';
    return {
      modes: root.querySelector('.demo-modes'),
      stage: root.querySelector('.demo-stage'),
      controls: root.querySelector('.demo-controls'),
      readout: root.querySelector('.demo-readout')
    };
  }

  function btn(label, onClick, cls) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'demo-btn' + (cls ? ' ' + cls : ''); b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  /* Segmented choice: [[value, label], ...] */
  function modes(host, options, current, onChange) {
    host.innerHTML = '';
    host.setAttribute('role', 'group');
    options.forEach(o => {
      const b = btn(o[1], () => {
        host.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        onChange(o[0]);
      }, 'seg');
      b.setAttribute('aria-pressed', String(o[0] === current));
      host.appendChild(b);
    });
  }

  /* Play/Pause + Step + Reset. step() returns false when there is nothing more to do. */
  function transport(host, step, reset, ms) {
    let timer = null;
    const play = btn('Play', () => (timer ? stop() : start()), 'primary');
    const stepB = btn('Step', () => { stop(); step(); });
    const resetB = btn('Reset', () => { stop(); reset(); });
    function start() {
      if (step() === false) { reset(); step(); }
      timer = setInterval(() => { if (step() === false) stop(); }, ms);
      play.textContent = 'Pause';
    }
    function stop() { if (timer) clearInterval(timer); timer = null; play.textContent = 'Play'; }
    host.append(play, stepB, resetB);
    return { stop: stop };
  }

  function slider(host, label, min, max, value, onInput, fmt) {
    const id = 'sl' + Math.random().toString(36).slice(2, 8);
    const wrap = document.createElement('label');
    wrap.className = 'demo-slider'; wrap.htmlFor = id;
    wrap.innerHTML = '<span>' + esc(label) + ' <strong></strong></span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" value="' + value + '">';
    const out = wrap.querySelector('strong'), input = wrap.querySelector('input');
    const show = () => { out.textContent = fmt ? fmt(Number(input.value)) : input.value; };
    input.addEventListener('input', () => { show(); onInput(Number(input.value)); });
    show(); host.appendChild(wrap);
    return input;
  }

  function svg(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || '') + '" font-family="var(--font)" font-size="13">' + body + '</svg>';
  }
  const txt = (x, y, s, attrs) => '<text x="' + x + '" y="' + y + '" ' + (attrs || '') + '>' + esc(s) + '</text>';


  /* A labelled <select>: options are [[value, label], ...]. */
  function select(host, label, options, value, onChange) {
    const wrap = document.createElement('label');
    wrap.className = 'demo-select';
    wrap.innerHTML = '<span>' + esc(label) + '</span><select>' +
      options.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === value ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>';
    wrap.querySelector('select').addEventListener('change', e => onChange(e.target.value));
    host.appendChild(wrap);
    return wrap.querySelector('select');
  }

  /* Registry. Demo files add to window.StudyDemos before DOMContentLoaded. */
  window.StudyDemos = window.StudyDemos || {};
  window.DemoKit = { shell, btn, modes, transport, slider, svg, txt, tc, select, T };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.demo[data-demo]').forEach(el => {
      const f = window.StudyDemos[el.getAttribute('data-demo')];
      if (f) f(el);
      else if (window.console) console.warn('No demo registered for data-demo="' + el.getAttribute('data-demo') + '"');
    });
  });
})();
