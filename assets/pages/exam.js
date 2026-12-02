/* Practice exam: timed, any order, flags, saved as you go, scored by topic and question type.
   Exam A = window.EXAM_A, Exam B = drawn from the quiz bank, Exam C = review-exercise focus (if the exam has review exercises). */
  (function () {
    const S = window.Study;
    const C = S.CFG;
    const el = id => document.getElementById(id);
    const LETTERS = ['A', 'B', 'C', 'D', 'E'];
    const N_QUESTIONS = S.EXAM_SETTINGS.questions;
    const MINUTES = S.EXAM_SETTINGS.minutes;
    const DURATION = MINUTES * 60 * 1000;
    const PACE = DURATION / N_QUESTIONS;
    const EXAM_A = window.EXAM_A || [];
    const BY_ID = {};
    window.QUIZ_BANK.concat(EXAM_A).forEach(q => { BY_ID[q.id] = q; });
    const HAS_MULTI = window.QUIZ_BANK.concat(EXAM_A).some(S.isMulti);

    /* Exam C: every question built from the review exercises, topped up from the other topics. */
    const REVIEW_TOPIC = S.hasReview ? (C.review.topic || 'review') : null;
    const REVIEW_QS = REVIEW_TOPIC ? window.QUIZ_BANK.filter(q => q.topic === REVIEW_TOPIC) : [];
    const HAS_C = REVIEW_QS.length > 0 && C.review.examC !== false;

    /* ---------- start screen (text comes from course.js, with defaults) ---------- */
    function secsPer() { return Math.round(DURATION / 1000 / N_QUESTIONS); }
    function paceWords() {
      const s = secsPer();
      return s < 100 ? s + ' seconds' : Math.floor(s / 60) + ' minutes ' + (s % 60) + ' seconds';
    }
    const ex = C.exam || {};
    const VERSIONS = [];
    if (EXAM_A.length) VERSIONS.push(['A', ex.labelA || 'Exam A: ' + EXAM_A.length + ' new questions',
      ex.noteA || 'Exam A uses questions you won\'t have seen in the topic quizzes. Take it first, as your real benchmark.']);
    VERSIONS.push(['B', ex.labelB || 'Exam B: ' + N_QUESTIONS + ' drawn from the quiz bank',
      ex.noteB || 'Exam B draws a fresh random ' + N_QUESTIONS + ' from the quiz bank each time, spread across all topics.']);
    if (HAS_C) VERSIONS.push(['C', ex.labelC || 'Exam C: review-exercise focus',
      ex.noteC || 'Exam C has all ' + REVIEW_QS.length + ' questions built from the review exercises, plus ' + Math.max(0, N_QUESTIONS - REVIEW_QS.length) + ' drawn from the other topics.']);

    el('exam-desc').textContent = ex.desc || (N_QUESTIONS + ' questions in ' + MINUTES + ' minutes, built like the real exam.');
    el('versions').innerHTML = VERSIONS.map((v, i) => '<button class="chip" type="button" role="radio" data-v="' + v[0] + '" aria-pressed="' + (i === 0) + '" aria-checked="' + (i === 0) + '">' + S.esc(v[1]) + '</button>').join('');
    el('version-note').textContent = VERSIONS[0][2];
    const rules = ex.rules || [
      'The timer runs for ' + MINUTES + ' minutes and submits automatically at zero. That\'s ' + paceWords() + ' per question.',
      HAS_MULTI ? 'Select-all-that-apply questions: partial credit for picking some of the correct options, but any wrong pick scores 0 for that question.' : null,
      'Answer in any order. Flag questions to come back to them; the panel shows what\'s answered and flagged.',
      'Your answers are saved in this browser as you go, so a refresh won\'t lose them.',
      'You see your score, a topic breakdown and an explanation for every question when you submit.'
    ].filter(Boolean);
    el('rules').innerHTML = rules.map(r => '<li>' + S.md(r) + '</li>').join('');
    el('timer').textContent = fmtTime(DURATION);
    el('res-legend').textContent = HAS_MULTI
      ? 'Green = full marks, gold = partial credit, red = wrong or blank. Click a number to jump to it.'
      : 'Green = correct, red = wrong or blank. Click a number to jump to it.';

    let version = VERSIONS[0][0], st = null, tick = null;

    el('versions').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      version = b.dataset.v;
      el('versions').querySelectorAll('button').forEach(x => { x.setAttribute('aria-pressed', String(x === b)); x.setAttribute('aria-checked', String(x === b)); });
      el('version-note').textContent = VERSIONS.find(v => v[0] === version)[2];
    }));

    function buildExamC() {
      const others = S.shuffle(window.QUIZ_BANK.filter(q => q.topic !== REVIEW_TOPIC)).slice(0, Math.max(0, N_QUESTIONS - REVIEW_QS.length));
      return others.concat(REVIEW_QS).sort((a, b) => S.TOPIC_ORDER.indexOf(a.topic) - S.TOPIC_ORDER.indexOf(b.topic));
    }

    function buildExamB() {
      const bank = window.QUIZ_BANK;
      const picked = [];
      S.TOPIC_ORDER.forEach(t => {
        const pool = S.shuffle(bank.filter(q => q.topic === t));
        picked.push.apply(picked, pool.slice(0, Math.round(N_QUESTIONS * pool.length / bank.length)));
      });
      const rest = S.shuffle(bank.filter(q => picked.indexOf(q) < 0));
      while (picked.length < N_QUESTIONS) picked.push(rest.shift());
      while (picked.length > N_QUESTIONS) picked.splice(Math.floor(Math.random() * picked.length), 1);
      return picked.sort((a, b) => S.TOPIC_ORDER.indexOf(a.topic) - S.TOPIC_ORDER.indexOf(b.topic));
    }

    function begin() {
      const qs = version === 'A' ? EXAM_A.slice() : version === 'C' ? buildExamC() : buildExamB();
      const orders = {};
      qs.forEach(q => { orders[q.id] = S.optionOrder(q); });
      st = { version: version, ids: qs.map(q => q.id), orders: orders, answers: {}, flags: {}, start: Date.now(), timed: !el('untimed').checked };
      save();
      openExam();
    }

    function save() { S.store.set('examInProgress', st); }
    const isAnswered = id => st.answers[id] !== undefined && !(Array.isArray(st.answers[id]) && !st.answers[id].length);
    const creditOf = q => (isAnswered(q.id) ? S.credit(q, st.answers[q.id]) : 0);

    function showHistory() {
      const attempts = S.store.get('examAttempts', []);
      const inProgress = S.store.get('examInProgress', null);
      el('resume').hidden = !inProgress;
      if (!attempts.length) { el('history').innerHTML = ''; return; }
      el('history').innerHTML = '<h2>Past attempts</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Exam</th><th>Score</th><th>Time used</th></tr></thead><tbody>' +
        attempts.slice().reverse().map(a => '<tr><td>' + new Date(a.when).toLocaleString() + '</td><td>' + a.version + '</td><td>' + S.fmtCredit(a.score) + ' / ' + a.total + ' (' + Math.round(100 * a.score / a.total) + '%)</td><td>' + fmtTime(a.used) + '</td></tr>').join('') +
        '</tbody></table></div>';
    }

    /* ---------- exam ---------- */
    function optionsHTML(q, i) {
      const ord = st.orders[q.id], multi = S.isMulti(q), mine = st.answers[q.id];
      const on = oi => (multi ? Array.isArray(mine) && mine.indexOf(oi) >= 0 : mine === oi);
      return '<div class="options' + (multi ? ' multi' : '') + '" role="' + (multi ? 'group' : 'radiogroup') + '" aria-label="Question ' + (i + 1) + ' choices">' +
        ord.map((oi, k) => '<button class="option" type="button" role="' + (multi ? 'checkbox' : 'radio') + '" data-i="' + i + '" data-o="' + oi + '" aria-checked="' + on(oi) + '"><span class="letter">' + LETTERS[k] + '</span><span>' + S.md(q.options[oi]) + '</span></button>').join('') +
        '</div>';
    }

    function openExam() {
      el('start').hidden = true; el('results').hidden = true; el('exam').hidden = false;
      const qs = st.ids.map(id => BY_ID[id]);
      el('questions').innerHTML = qs.map((q, i) =>
        '<section class="exam-q" id="q-' + i + '">' +
        '<div class="q-meta"><span>Question ' + (i + 1) + ' of ' + qs.length + '</span><span>' + S.KIND_LABEL[q.kind] + '</span></div>' +
        S.stemHTML(q) + optionsHTML(q, i) +
        '<div class="btn-row"><button class="btn quiet flag-btn" type="button" data-i="' + i + '" aria-pressed="' + Boolean(st.flags[q.id]) + '">' + (st.flags[q.id] ? 'Flagged' : 'Flag for review') + '</button>' +
        '<button class="btn quiet clear-btn" type="button" data-i="' + i + '">Clear answer</button></div></section>').join('');

      el('questions').querySelectorAll('.option').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.i), q = BY_ID[st.ids[i]], oi = Number(b.dataset.o);
        if (S.isMulti(q)) {
          const cur = Array.isArray(st.answers[q.id]) ? st.answers[q.id].slice() : [];
          const at = cur.indexOf(oi);
          if (at >= 0) cur.splice(at, 1); else cur.push(oi);
          if (cur.length) st.answers[q.id] = cur; else delete st.answers[q.id];
          b.setAttribute('aria-checked', String(at < 0));
        } else {
          st.answers[q.id] = oi;
          b.parentElement.querySelectorAll('.option').forEach(x => x.setAttribute('aria-checked', String(x === b)));
        }
        save(); updateGrid();
      }));
      el('questions').querySelectorAll('.flag-btn').forEach(b => b.addEventListener('click', () => {
        const q = BY_ID[st.ids[Number(b.dataset.i)]];
        st.flags[q.id] = !st.flags[q.id];
        b.setAttribute('aria-pressed', String(st.flags[q.id]));
        b.textContent = st.flags[q.id] ? 'Flagged' : 'Flag for review';
        save(); updateGrid();
      }));
      el('questions').querySelectorAll('.clear-btn').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.i), q = BY_ID[st.ids[i]];
        delete st.answers[q.id];
        el('q-' + i).querySelectorAll('.option').forEach(x => x.setAttribute('aria-checked', 'false'));
        save(); updateGrid();
      }));

      el('grid').innerHTML = st.ids.map((id, i) => '<button type="button" data-i="' + i + '">' + (i + 1) + '</button>').join('');
      el('grid').querySelectorAll('button').forEach(b => b.addEventListener('click', () => jump(Number(b.dataset.i))));
      updateGrid();

      clearInterval(tick);
      if (st.timed) { tick = setInterval(updateTimer, 1000); updateTimer(); }
      else { el('timer').textContent = 'Untimed'; el('pace').textContent = ''; }
      window.scrollTo(0, 0);
    }

    function jump(i) {
      const target = el('q-' + i) || el('rq-' + i);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el('side').classList.remove('open'); el('toggle-grid').setAttribute('aria-expanded', 'false');
    }

    function answeredCount() { return st.ids.filter(isAnswered).length; }

    function updateGrid() {
      const n = answeredCount();
      el('grid').querySelectorAll('button').forEach((b, i) => {
        const id = st.ids[i];
        b.classList.toggle('answered', isAnswered(id));
        b.classList.toggle('flagged', Boolean(st.flags[id]));
        b.setAttribute('aria-label', 'Question ' + (i + 1) + (isAnswered(id) ? ', answered' : ', not answered') + (st.flags[id] ? ', flagged' : ''));
      });
      el('submit').textContent = 'Submit exam (' + n + '/' + st.ids.length + ')';
      if (!st.timed) el('pace').textContent = n + ' of ' + st.ids.length + ' answered';
    }

    function fmtTime(ms) {
      const s = Math.max(0, Math.round(ms / 1000));
      return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    }

    function updateTimer() {
      const elapsed = Date.now() - st.start;
      const left = DURATION - elapsed;
      el('timer').textContent = fmtTime(left);
      el('timer').classList.toggle('low', left < 5 * 60 * 1000);
      const target = Math.min(st.ids.length, Math.floor(elapsed / PACE) + 1);
      el('pace').textContent = answeredCount() + ' of ' + st.ids.length + ' answered. On ' + (secsPer() < 100 ? 'a ' + secsPer() + '-second pace' : 'pace') + ' you\'d be at question ' + target + '.';
      if (left <= 0) { clearInterval(tick); submit(true); }
    }

    function submit(auto) {
      const blank = st.ids.length - answeredCount();
      if (!auto && blank > 0 && !window.confirm(blank + ' question' + (blank === 1 ? ' is' : 's are') + ' unanswered. Submit anyway?')) return;
      clearInterval(tick);
      const qs = st.ids.map(id => BY_ID[id]);
      const score = Math.round(qs.reduce((s, q) => s + creditOf(q), 0) * 100) / 100;
      const used = Math.min(Date.now() - st.start, DURATION);
      const attempts = S.store.get('examAttempts', []);
      attempts.push({ when: Date.now(), version: st.version, score: score, total: qs.length, used: used });
      S.store.set('examAttempts', attempts);
      S.store.remove('examInProgress');
      showResults(qs, score, used, auto);
    }

    /* ---------- results ---------- */
    let reviewFilter = 'missed', lastQs = [];
    function showResults(qs, score, used, auto) {
      lastQs = qs;
      el('exam').hidden = true; el('results').hidden = false;
      const pct = Math.round(100 * score / qs.length);
      el('res-title').textContent = 'Exam ' + st.version + ' results';
      el('res-score').textContent = S.fmtCredit(score) + ' / ' + qs.length + ' (' + pct + '%)';
      el('res-sub').textContent = (auto ? 'Time ran out. ' : '') + (st.timed ? 'Time used: ' + fmtTime(used) + ' of ' + fmtTime(DURATION) + '.' : 'Untimed attempt.');

      function table(keys, keyOf, label) {
        const rows = keys.map(k => {
          const sub = qs.filter(q => keyOf(q) === k);
          if (!sub.length) return '';
          const got = Math.round(sub.reduce((s, q) => s + creditOf(q), 0) * 100) / 100;
          const p = Math.round(100 * got / sub.length);
          return '<tr><td>' + S.esc(label(k)) + '</td><td class="bar-cell"><div class="mini-bar"><span style="width:' + p + '%"></span></div></td><td>' + S.fmtCredit(got) + ' / ' + sub.length + '</td></tr>';
        }).join('');
        return '<thead><tr><th>Area</th><th class="bar-cell">Score</th><th>Marks</th></tr></thead><tbody>' + rows + '</tbody>';
      }
      el('by-topic').innerHTML = table(S.TOPIC_ORDER, q => q.topic, k => S.TOPICS[k]);
      el('by-kind').innerHTML = table(['concept', 'calc', 'code', 'graph', 'saa'], q => (S.isMulti(q) ? 'saa' : q.kind), k => (k === 'saa' ? 'Select all that apply' : S.KIND_LABEL[k]));

      el('res-grid').innerHTML = qs.map((q, i) => {
        const c = creditOf(q);
        return '<button type="button" data-i="' + i + '" class="' + (c === 1 ? 'right' : c > 0 ? 'part' : 'miss') + '">' + (i + 1) + '</button>';
      }).join('');
      el('res-grid').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        if (reviewFilter !== 'all') setFilter('all');
        jump(Number(b.dataset.i));
      }));
      renderReview();
      window.scrollTo(0, 0);
    }

    function setFilter(f) {
      reviewFilter = f;
      el('review-filter').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.f === f)));
      renderReview();
    }
    el('review-filter').querySelectorAll('button').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.f)));

    function renderReview() {
      const items = lastQs.map((q, i) => ({ q: q, i: i })).filter(o => {
        const full = creditOf(o.q) === 1;
        return reviewFilter === 'all' || (reviewFilter === 'missed' && !full) || (reviewFilter === 'flagged' && st.flags[o.q.id]);
      });
      if (!items.length) {
        el('review').innerHTML = '<p>' + (reviewFilter === 'missed' ? 'You missed nothing.' : 'You didn\'t flag any questions.') + '</p>';
        return;
      }
      el('review').innerHTML = items.map(o => {
        const q = o.q, ord = st.orders[q.id], multi = S.isMulti(q), mine = st.answers[q.id], c = creditOf(q);
        const right = multi ? q.answer : [q.answer];
        const picked = mine === undefined ? [] : (multi ? mine : [mine]);
        const head = c === 1 ? 'Correct.' : c > 0 ? 'Partial credit: ' + S.fmtCredit(c) + '.' : (!isAnswered(q.id) ? 'Not answered.' : (multi ? 'Scores 0: at least one pick is wrong.' : 'Incorrect.'));
        return '<section class="exam-q" id="rq-' + o.i + '"><div class="q-meta"><span>Question ' + (o.i + 1) + '</span><span>' + S.TOPICS[q.topic] + '</span><span>' + S.KIND_LABEL[q.kind] + '</span></div>' +
          S.stemHTML(q) + '<div class="options' + (multi ? ' multi' : '') + '">' +
          ord.map((oi, k) => {
            const isR = right.indexOf(oi) >= 0, isP = picked.indexOf(oi) >= 0;
            const cls = isR && isP ? ' correct' : isR ? (multi ? ' missed' : ' correct') : isP ? ' wrong' : '';
            return '<div class="option' + cls + '"><span class="letter">' + LETTERS[k] + '</span><span>' + S.md(q.options[oi]) + '</span></div>';
          }).join('') +
          '</div><div class="feedback ' + (c === 1 ? 'ok' : c > 0 ? 'part' : 'no') + '"><strong>' + head + '</strong>' + S.md(q.why) + '</div></section>';
      }).join('');
    }

    /* ---------- wiring ---------- */
    el('begin').addEventListener('click', () => {
      if (S.store.get('examInProgress', null) && !window.confirm('Start a new exam? Your exam in progress will be discarded.')) return;
      begin();
    });
    el('resume').addEventListener('click', () => {
      st = S.store.get('examInProgress', null);
      if (!st || !st.ids.every(id => BY_ID[id])) { S.store.remove('examInProgress'); showHistory(); return; }
      if (st.timed && Date.now() - st.start >= DURATION) { openExam(); submit(true); return; }
      openExam();
    });
    el('submit').addEventListener('click', () => submit(false));
    el('toggle-grid').addEventListener('click', () => {
      const open = el('side').classList.toggle('open');
      el('toggle-grid').setAttribute('aria-expanded', String(open));
    });
    el('new-exam').addEventListener('click', () => {
      el('results').hidden = true; el('start').hidden = false; showHistory(); window.scrollTo(0, 0);
    });

    showHistory();
  })();
  
