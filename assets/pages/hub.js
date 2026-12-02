/* Course home (root index.html): the next exam, every exam with its countdown, and course facts. */
(function () {
  const S = window.Study, K = S.COURSE;
  const el = id => document.getElementById(id);
  const today = new Date();
  const upcoming = S.EXAMS.filter(e => S.daysUntil(e.date, today) >= 0);
  const next = upcoming[0] || null;

  document.title = K.code + ' ' + (K.name || '') + ' Study';
  el('course-name').textContent = K.code + (K.name ? ' ' + K.name : '') + (K.term ? ', ' + K.term : '');
  if (next) {
    el('hub-title').textContent = next.label + ' is ' + S.dateText(next);
    el('hub-when').textContent = next.format || '';
    el('countdown').innerHTML = S.countdownHTML(S.daysUntil(next.date, today));
    el('go-exam').href = next.id + '/exam.html';
    el('go-read').href = next.id + '/read.html';
  } else {
    el('hub-title').textContent = 'Every exam has passed';
    el('hub-when').textContent = 'The study pages stay here for review.';
    el('hub-buttons').hidden = true;
  }

  /* One row per exam. */
  el('exam-list').innerHTML = S.EXAMS.map(e => {
    const d = S.daysUntil(e.date, today);
    const stat = d > 1 ? 'In ' + d + ' days' : d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : 'Passed';
    return '<li><a href="' + e.id + '/index.html"><span class="name">' + S.esc(e.label) + '</span>' +
      '<span class="desc">' + S.esc(S.dateText(e) + '. ' + (e.blurb || '')) + '</span>' +
      '<span class="stat">' + stat + '</span></a></li>';
  }).join('');

  /* Lanes: best practice-exam score per exam (up to 4 lanes, in the thread colours). */
  const box = el('hub-lanes').querySelector('.lane-box');
  const line = box.querySelector('.barrier-line');
  const shown = S.EXAMS.slice(0, 4);
  const vals = shown.map(e => {
    const a = S.storeFor(e.id).get('examAttempts', []);
    return a.length ? Math.max.apply(null, a.map(x => Math.round(100 * x.score / x.total))) : 0;
  });
  shown.forEach((e, i) => {
    const d = document.createElement('div');
    d.className = 'lane';
    d.innerHTML = '<span class="lane-name">' + S.esc(e.label) + ' ' + vals[i] + '%</span><div class="lane-track"><div class="lane-bar"></div></div>';
    box.insertBefore(d, line);
  });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    box.querySelectorAll('.lane-bar').forEach((b, i) => { b.style.width = Math.max(2, vals[i]) + '%'; });
  }));

  /* Course facts. */
  const facts = K.facts || [];
  el('facts').innerHTML = facts.map(f => '<dt>' + S.esc(f[0]) + '</dt><dd>' + S.md(f[1]) + '</dd>').join('');
  el('facts-wrap').hidden = !facts.length;
})();
