/* An exam's home page: countdown, progress stats, the next-exam banner and the optional live progress lanes.
   Every element is optional; the page shows whichever of these ids it has. */
(function () {
  const S = window.Study, C = S.CFG;
  const el = id => document.getElementById(id);
  const set = (id, text) => { if (el(id)) el(id).textContent = text; };

  /* Hero text from course.js when the page leaves it empty. */
  if (el('exam-title') && !el('exam-title').textContent.trim()) el('exam-title').textContent = C.label + ' is ' + S.dateText(C);
  if (el('exam-when') && !el('exam-when').textContent.trim()) el('exam-when').textContent = C.format || '';
  if (el('countdown')) el('countdown').innerHTML = S.countdownHTML(S.daysUntilExam());

  const cards = window.FLASHCARDS || [];
  const keys = new Set(cards.map(c => c.topic + ':' + c.front));
  const known = S.store.get('cardsKnown', []).filter(k => keys.has(k));
  set('stat-cards', known.length + ' of ' + cards.length + ' known');

  const nEx = S.hasReview ? (C.review.exercises || 0) : 0;
  const rdone = S.store.get('reviewDone', []);
  set('stat-review', Math.min(rdone.length, nEx) + ' of ' + nEx + ' done');

  const best = S.store.get('quizBest', {});
  const tried = S.TOPIC_ORDER.filter(t => best[t]).length;
  set('stat-quiz', tried + ' of ' + S.TOPIC_ORDER.length + ' topics tried');

  const attempts = S.store.get('examAttempts', []);
  const bestExam = attempts.length ? Math.max.apply(null, attempts.map(a => Math.round(100 * a.score / a.total))) : null;
  set('stat-exam', bestExam === null ? 'Not taken yet' : 'Best ' + bestExam + '%');

  /* Banner for the next exam, once this one has passed. */
  const banner = el('next-exam');
  if (banner) {
    const i = S.EXAMS.indexOf(C), next = S.EXAMS[i + 1];
    if (next && S.daysUntilExam() < 0 && S.daysUntil(next.date) >= 0) {
      banner.href = '../' + next.id + '/index.html';
      banner.innerHTML = '<strong>' + S.esc(next.label + ' is ' + S.dateText(next)) + '.</strong> <span>' +
        S.esc(next.banner || 'Reading, flashcards, quizzes and a practice exam') + ' →</span>';
      banner.hidden = false;
    }
  }

  /* Live progress lanes: <figure class="lanes live" id="live-lanes"> gets one lane per measure. */
  const lanes = el('live-lanes');
  if (lanes) {
    const rows = [
      ['cards', cards.length ? 100 * known.length / cards.length : 0],
      ['quizzes', S.TOPIC_ORDER.length ? 100 * tried / S.TOPIC_ORDER.length : 0],
      nEx ? ['review', 100 * Math.min(rdone.length, nEx) / nEx] : null,
      ['exam', bestExam || 0]
    ].filter(Boolean);
    const box = lanes.querySelector('.lane-box');
    box.querySelectorAll('.lane').forEach(n => n.remove());
    const line = box.querySelector('.barrier-line');
    rows.forEach(r => {
      const d = document.createElement('div');
      d.className = 'lane';
      d.innerHTML = '<span class="lane-name">' + r[0] + ' ' + Math.round(r[1]) + '%</span><div class="lane-track"><div class="lane-bar"></div></div>';
      box.insertBefore(d, line);
    });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      box.querySelectorAll('.lane-bar').forEach((b, i) => { b.style.width = Math.max(2, rows[i][1]) + '%'; });
    }));
  }
})();
