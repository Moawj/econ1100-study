#!/usr/bin/env node
/* Create or refresh an exam folder from course.js.

     node tools/new-exam.js <exam id>          create <id>/ (skeleton content) or refresh its page shells
     node tools/new-exam.js --all              refresh the shells of every exam in course.js
     node tools/new-exam.js <id> --reset       also overwrite index/read/review and data files with the skeleton

   Shells (always rewritten): flashcards.html, quiz.html, exam.html. Their behaviour lives in assets/pages/*.js
   and their text in course.js, so rewriting them never loses content.
   Content (written only when missing, or with --reset): index.html, read.html, review.html (if the exam has
   review exercises), data/flashcards.js, data/bank.js, data/exam.js, data/review.js. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'course.js'), 'utf8'), sandbox);
const COURSE = sandbox.window.COURSE;

const args = process.argv.slice(2);
const reset = args.includes('--reset');
const ids = args.includes('--all') ? COURSE.exams.map(e => e.id) : args.filter(a => !a.startsWith('--'));
if (!ids.length) { console.error('Usage: node tools/new-exam.js <exam id> | --all  [--reset]'); process.exit(1); }

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function head(e, title, extra) {
  return `<!doctype html>
<html lang="en" data-exam="${e.id}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title ? title + ' — ' : '')}${esc(COURSE.code)} ${esc(e.label)} Study</title>${extra || ''}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/style.css">
  <link rel="stylesheet" href="../assets/katex/katex.min.css">
</head>`;
}
const ICON = `\n  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect y='1' width='16' height='2.5' rx='1' fill='%232546c9'/%3E%3Crect y='5' width='11' height='2.5' rx='1' fill='%230e8570'/%3E%3Crect y='9' width='14' height='2.5' rx='1' fill='%23a8378a'/%3E%3Crect y='13' width='8' height='2.5' rx='1' fill='%23b98200'/%3E%3C/svg%3E">`;
const core = `  <script src="../course.js"></script>
  <script src="../assets/katex/katex.min.js"></script>
  <script src="../assets/common.js"></script>`;
const reviewData = e => (e.review ? '\n  <script src="data/review.js"></script>' : '');

/* ---------------- shells ---------------- */
const flashcards = e => `${head(e, 'Flashcards')}
<body data-page="flashcards">
  <header id="site-header"></header>
  <main>
    <div class="page-head">
      <h1>Flashcards</h1>
      <p id="page-intro">Key terms, definitions and rules. Flip a card, then mark whether you knew it.</p>
    </div>

    <div class="fc-wrap">
      <div class="chip-row" id="topics" role="group" aria-label="Topic"></div>
      <div class="btn-row" style="margin-bottom:18px">
        <label class="inline"><input type="checkbox" id="learning-only"> Only cards I'm still learning</label>
        <button class="btn quiet" type="button" id="shuffle">Shuffle</button>
        <button class="btn quiet" type="button" id="reset">Reset progress</button>
      </div>

      <div class="fc-meta"><span id="position"></span><span id="known-count"></span></div>
      <div class="fc-progress" aria-hidden="true"><span id="known-bar"></span></div>

      <div id="stage">
        <div class="card-stage">
          <button class="flashcard" id="card" type="button" aria-live="polite">
            <div class="face front"><span class="topic-tag" id="front-topic"></span><div class="text" id="front-text"></div><span class="hint">Click or press Space to flip</span></div>
            <div class="face back"><span class="topic-tag" id="back-topic"></span><div class="text" id="back-text"></div></div>
          </button>
        </div>
        <div class="btn-row">
          <button class="btn quiet" type="button" id="prev">Previous</button>
          <button class="btn secondary" type="button" id="again">Still learning</button>
          <button class="btn" type="button" id="got">Got it</button>
          <button class="btn quiet" type="button" id="next">Next</button>
        </div>
        <p class="muted" style="margin-top:14px;font-size:0.9rem">Keys: <span class="kbd">Space</span> flip, <span class="kbd">←</span> <span class="kbd">→</span> move, <span class="kbd">G</span> got it, <span class="kbd">L</span> still learning.</p>
      </div>
      <div id="empty" hidden>
        <p class="lead"><strong>You know every card in this set.</strong></p>
        <p>Turn off "Only cards I'm still learning" to review them all, or pick another topic.</p>
      </div>
    </div>
  </main>

${core}
  <script src="data/flashcards.js"></script>
  <script src="../assets/pages/flashcards.js"></script>
</body>
</html>
`;

const quiz = e => `${head(e, 'Quizzes')}
<body data-page="quiz">
  <header id="site-header"></header>
  <main>
    <div id="picker">
      <div class="page-head">
        <h1>Topic quizzes</h1>
        <p id="page-intro">Pick a topic. You'll see whether each answer is right, and why, before moving on. Answer choices are shuffled every time.</p>
        <p id="saa-note" hidden><strong>Select all that apply</strong> questions are scored like the <span id="exam-word">exam</span>: partial credit for picking some of the correct options, but <strong>any wrong pick scores 0</strong>.</p>
      </div>
      <div class="btn-row" style="margin-bottom:18px">
        <label class="inline">Length
          <select id="length">
            <option value="10">10 questions</option>
            <option value="all">Every question in the topic</option>
          </select>
        </label>
      </div>
      <ul class="topic-picker" id="topic-list"></ul>
    </div>

    <div id="runner" hidden>
      <div class="qcard">
        <div class="progress-line" aria-hidden="true"><span id="bar"></span></div>
        <div class="q-meta"><span id="q-pos"></span><span id="q-topic"></span><span id="q-kind"></span></div>
        <div id="stem"></div>
        <div class="options" id="options" role="group" aria-label="Answer choices"></div>
        <div id="feedback"></div>
        <div class="btn-row">
          <button class="btn" type="button" id="check" hidden>Check answer</button>
          <button class="btn" type="button" id="next" hidden>Next question</button>
          <button class="btn quiet" type="button" id="quit">End quiz</button>
        </div>
        <p class="muted" id="keys-hint" style="margin-top:14px;font-size:0.9rem"></p>
      </div>
    </div>

    <div id="results" hidden>
      <div class="qcard">
        <h1 id="r-title">Quiz complete</h1>
        <p class="score-big" id="r-score"></p>
        <p class="muted" id="r-sub"></p>
        <div class="btn-row" style="margin:18px 0 30px">
          <button class="btn" type="button" id="retry-missed">Retry the ones I missed</button>
          <button class="btn secondary" type="button" id="again">New quiz on this topic</button>
          <button class="btn quiet" type="button" id="back">All topics</button>
        </div>
        <div id="review"></div>
      </div>
    </div>
  </main>

${core}
  <script src="data/bank.js"></script>${reviewData(e)}
  <script src="../assets/pages/quiz.js"></script>
</body>
</html>
`;

const exam = e => `${head(e, 'Practice exam')}
<body data-page="exam">
  <header id="site-header"></header>
  <main>
    <!-- Start -->
    <div id="start" class="start-panel">
      <div class="page-head">
        <h1>Practice exam</h1>
        <p id="exam-desc"></p>
      </div>
      <h2 style="margin-top:0">Choose an exam</h2>
      <div class="chip-row" role="radiogroup" aria-label="Exam version" id="versions"></div>
      <p class="muted" id="version-note"></p>
      <h2>Rules</h2>
      <ul class="rules" id="rules"></ul>
      <p><label class="inline"><input type="checkbox" id="untimed"> Practice without the timer</label></p>
      <div class="btn-row" style="margin-top:18px">
        <button class="btn" type="button" id="begin">Start the exam</button>
        <button class="btn secondary" type="button" id="resume" hidden>Resume exam in progress</button>
      </div>
      <div id="history"></div>
    </div>

    <!-- In progress -->
    <div id="exam" hidden>
      <div class="exam-layout">
        <div id="questions"></div>
        <aside class="exam-side" id="side" aria-label="Exam progress">
          <div class="timer" id="timer" role="timer" aria-live="off"></div>
          <div class="pace" id="pace"></div>
          <div class="btn-row" style="margin-bottom:8px">
            <button class="btn" type="button" id="submit">Submit exam</button>
            <button class="btn quiet grid-toggle" type="button" id="toggle-grid" aria-expanded="false">Questions</button>
          </div>
          <div class="qgrid" id="grid"></div>
          <div class="legend">
            <span><span class="kbd" style="background:var(--ink);color:var(--paper)">12</span> answered</span>
            <span><span class="kbd">12</span> not answered; a gold dot means flagged</span>
          </div>
        </aside>
      </div>
    </div>

    <!-- Results -->
    <div id="results" hidden>
      <div class="exam-layout">
        <div>
          <h1 id="res-title">Exam results</h1>
          <p class="score-big" id="res-score"></p>
          <p class="muted" id="res-sub"></p>
          <h2>By topic</h2>
          <div class="table-wrap"><table class="breakdown" id="by-topic"></table></div>
          <h2>By question type</h2>
          <div class="table-wrap"><table class="breakdown" id="by-kind"></table></div>
          <h2>Review</h2>
          <div class="chip-row" id="review-filter" role="group" aria-label="Show">
            <button class="chip" type="button" data-f="missed" aria-pressed="true">Missed</button>
            <button class="chip" type="button" data-f="flagged" aria-pressed="false">Flagged</button>
            <button class="chip" type="button" data-f="all" aria-pressed="false">All questions</button>
          </div>
          <div id="review"></div>
          <div class="btn-row" style="margin-top:20px">
            <button class="btn" type="button" id="new-exam">Take another exam</button>
            <a class="btn secondary" href="quiz.html">Practice weak topics</a>
          </div>
        </div>
        <aside class="exam-side">
          <div class="qgrid" id="res-grid" style="display:grid"></div>
          <div class="legend"><span id="res-legend"></span></div>
        </aside>
      </div>
    </div>
  </main>

${core}
  <script src="data/bank.js"></script>${reviewData(e)}
  <script src="data/exam.js"></script>
  <script src="../assets/pages/exam.js"></script>
</body>
</html>
`;

/* ---------------- skeleton content ---------------- */
const topicKeys = e => Object.keys(e.topics || {});

const index = e => `${head(e, '', '\n  <meta name="description" content="' + esc('Reading, flashcards, topic quizzes and a timed practice exam for ' + COURSE.code + ' ' + (COURSE.name || '') + ' ' + e.label + '.') + '">' + ICON)}
<body data-page="home">
  <header id="site-header"></header>
  <main>
    <a class="next-exam" id="next-exam" hidden></a>
    <section class="hero">
      <div>
        <h1 id="exam-title"></h1>
        <p class="when" id="exam-when"></p>
        <p class="countdown" id="countdown"></p>
        <div class="btn-row">
          <a class="btn" href="exam.html">Take the practice exam</a>
          <a class="btn secondary" href="read.html">Start reading</a>
        </div>
      </div>
      <!-- Hero figure. Default: your progress, animated. Replace with a course-specific figure if you like. -->
      <figure class="lanes live" id="live-lanes" aria-label="Your progress: cards known, quiz topics tried${e.review ? ', review exercises done' : ''} and best practice exam score">
        <div class="lane-box">
          <span class="barrier-label" aria-hidden="true">target 80%</span>
          <div class="barrier-line" aria-hidden="true"></div>
        </div>
        <figcaption class="lanes-caption">Your progress so far. Aim to get every lane past the line before exam day.</figcaption>
      </figure>
    </section>

    <div class="home-grid">
      <section aria-labelledby="study-h">
        <h2 id="study-h" style="margin-top:0">Study</h2>
        <ul class="study-list">
          <li><a href="read.html"><span class="name">Read</span><span class="desc">Every topic on the exam, with examples, formulas, demos and a cheat sheet.</span><span class="stat">${topicKeys(e).filter(k => !e.review || k !== (e.review.topic || 'review')).length} topics</span></a></li>${e.review ? `
          <li><a href="review.html"><span class="name">Review</span><span class="desc">The recommended practice exercises, each with a worked solution to reveal once you've tried it.</span><span class="stat" id="stat-review"></span></a></li>` : ''}
          <li><a href="flashcards.html"><span class="name">Flashcards</span><span class="desc">Definitions, formulas and rules for the recall questions.</span><span class="stat" id="stat-cards"></span></a></li>
          <li><a href="quiz.html"><span class="name">Topic quizzes</span><span class="desc">Multiple choice by topic, with an explanation after every answer.</span><span class="stat" id="stat-quiz"></span></a></li>
          <li><a href="exam.html"><span class="name">Practice exam</span><span class="desc">${e.questions || 50} questions in ${e.minutes || 60} minutes, scored by topic.</span><span class="stat" id="stat-exam"></span></a></li>
        </ul>
      </section>

      <aside aria-labelledby="facts-h">
        <h2 id="facts-h" style="margin-top:0">About the exam</h2>
        <dl class="facts">
          <dt>Format</dt>
          <dd>TODO: number and kind of questions, time, aids allowed.</dd>
          <dt>Scoring</dt>
          <dd>TODO: marks, penalties, partial credit.</dd>
          <dt>Covers</dt>
          <dd>TODO: lectures, chapters, what's excluded.</dd>
          <dt>Worth</dt>
          <dd>TODO: % of the final grade.</dd>
        </dl>
      </aside>
    </div>
  </main>

${core}
  <script src="data/flashcards.js"></script>
  <script src="data/bank.js"></script>${reviewData(e)}
  <script src="../assets/pages/home.js"></script>
</body>
</html>
`;

const read = e => {
  const keys = topicKeys(e).filter(k => !e.review || k !== (e.review.topic || 'review'));
  const toc = keys.map((k, i) => `          <li><a href="#${k}">${i + 1}. ${esc(e.topics[k])}</a></li>`).join('\n');
  const secs = keys.map((k, i) => `<!-- ================= ${i + 1} ================= -->
<section id="${k}">
<h2>${i + 1}. ${esc(e.topics[k])}</h2>
<p class="source">TODO: lectures and textbook sections</p>
<p class="lead">TODO: the one-sentence idea of this topic.</p>
<h3>TODO subheading</h3>
<p>TODO</p>
</section>
`).join('\n');
  return `${head(e, 'Read')}
<body data-page="read">
  <header id="site-header"></header>
  <main>
    <div class="page-head">
      <h1>Read</h1>
      <p>Everything on the exam, in lecture order. Each section names the lectures and textbook sections it comes from, and the blue-edged boxes are demos you can step through.</p>
    </div>

    <div class="reading">
      <nav class="toc" aria-label="Sections">
        <ol>
${toc}
          <li><a href="#cheat">Cheat sheet</a></li>
        </ol>
      </nav>

      <article class="article">

${secs}
<!-- ================= Cheat sheet ================= -->
<section id="cheat">
<h2>Cheat sheet</h2>
<p>TODO</p>
<h3>Pitfalls the exam can test</h3>
<ul>
<li>TODO</li>
</ul>
</section>

      </article>
    </div>
  </main>
${core}
  <script src="../assets/demokit.js"></script>
  <!-- Demo files this page uses, e.g. <script src="../assets/demos/<course>.js"></script> -->
  <script src="../assets/pages/read.js"></script>
</body>
</html>
`;
};

const review = e => `${head(e, 'Review')}
<body data-page="review">
  <header id="site-header"></header>
  <main>
    <div class="page-head">
      <h1>Review exercises</h1>
      <p>TODO: where these exercises come from. Try each one on paper first, then open its worked solution.</p>
    </div>

    <div class="review-bar">
      <div><strong id="done-count">0 of 0</strong> <span class="muted">exercises done</span>
        <div class="fc-progress" aria-hidden="true"><span id="done-bar"></span></div></div>
      <div class="btn-row">
        <a class="btn" id="review-quiz" href="quiz.html">Quiz me on these</a>
        <a class="btn secondary" href="exam.html">Exam C: review focus</a>
      </div>
    </div>
    <p class="muted review-note">TODO: how the solutions were checked.</p>

    <div class="reading">
      <nav class="toc" aria-label="Chapters">
        <ol>
          <li><a href="#ch1">Chapter 1</a></li>
        </ol>
      </nav>
      <article class="article">

<section id="ch1">
<h2>Chapter 1</h2>

<div class="ex" data-ex="1.1">
<div class="ex-head"><span class="ex-num">1.1</span><span class="ex-topic">TODO short title</span><label class="ex-done"><input type="checkbox"> Done</label></div>
<p class="ex-prompt">TODO: the exercise, in full.</p>
<details><summary>Show worked solution</summary>
<p>TODO</p>
</details>
</div>
</section>

      </article>
    </div>
  </main>
${core}
  <script src="data/bank.js"></script>${reviewData(e)}
  <script src="../assets/pages/review.js"></script>
</body>
</html>
`;

const dataFlashcards = e => `/* Flashcards: { topic, front, back }. Inline \`code\` and **bold** are rendered. */
window.FLASHCARDS = [
${topicKeys(e).slice(0, 1).map(k => `  { topic: '${k}', front: 'TODO term', back: 'TODO definition. Use **bold** for the key words and \`code\` for code.' }`).join(',\n')}
];
`;
const dataBank = e => `/* Topic quiz bank. Each question:
   { id, topic, kind: 'concept'|'calc'|'code'|'graph', q, ctx?, code?, chart?, options[], answer, why }
   answer is an option index, or an array of indices for a select-all-that-apply question.
   Options are shuffled when shown. Inline \`code\` and **bold** in q/options/why are rendered by assets/common.js. */
(function () {
  window.QUIZ_BANK = [
${topicKeys(e).slice(0, 1).map(k => `    { id: 'b1', topic: '${k}', kind: 'concept', q: 'TODO question?',
      options: ['TODO right answer', 'TODO wrong 1', 'TODO wrong 2', 'TODO wrong 3'], answer: 0,
      why: 'TODO why the answer is right and why the tempting wrong options fail.' }`).join(',\n')}
  ];
})();
`;
const dataExam = e => `/* Practice Exam A: fresh questions, none repeated from the quiz bank. Same schema as data/bank.js.
   Ids must not clash with the bank's (use a prefix such as 'x'). */
(function () {
  window.EXAM_A = [
  ];
})();
`;
const dataReview = e => `/* Questions built from the review exercises. Loaded after data/bank.js; appends to QUIZ_BANK under
   topic '${(e.review && e.review.topic) || 'review'}'. Same schema as bank.js. */
(function () {
  const R = [
  ];
  window.REVIEW_BANK = R;
  window.QUIZ_BANK = (window.QUIZ_BANK || []).concat(R);
})();
`;

/* ---------------- write ---------------- */
for (const id of ids) {
  const e = COURSE.exams.find(x => x.id === id);
  if (!e) { console.error('No exam with id "' + id + '" in course.js'); process.exit(1); }
  const dir = path.join(ROOT, id);
  fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
  const written = [];
  const put = (rel, text, always) => {
    const p = path.join(dir, rel);
    if (always || reset || !fs.existsSync(p)) { fs.writeFileSync(p, text); written.push(rel); }
  };
  put('flashcards.html', flashcards(e), true);
  put('quiz.html', quiz(e), true);
  put('exam.html', exam(e), true);
  put('index.html', index(e));
  put('read.html', read(e));
  if (e.review) { put('review.html', review(e)); put('data/review.js', dataReview(e)); }
  put('data/flashcards.js', dataFlashcards(e));
  put('data/bank.js', dataBank(e));
  put('data/exam.js', dataExam(e));
  console.log(id + '/: ' + (written.length ? written.join(', ') : 'nothing to write'));
}
