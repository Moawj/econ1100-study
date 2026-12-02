# ECON*1100 study site

Reading, flashcards, topic quizzes and a timed practice exam for the ECON*1100 Introductory Macroeconomics final, live at https://moawj.github.io/econ1100-study/. What it was built from and what's still to come is in [MATERIALS.md](MATERIALS.md). `python3 tools/check_calcs.py` rechecks every calculation answer.

The rest of this file documents the site engine, which comes from the study-site template.

## About the template

A static study site for any course: one folder per midterm or final, each with **Read** (topics, cheat sheet, interactive demos), **Review** (exercises with hidden worked solutions, optional), **Flashcards**, **Topic quizzes** and a timed **Practice exam**. There's no build step and no dependencies, and it's hosted on GitHub Pages.

It ships with the full CIS*3090 Parallel Programming site (`mt1/`, `mt2/`) as the worked example. Every page of that example is pixel-identical to the original site.

## Make a site for a new course

The fast way is the `course-study-site` skill in Claude: attach your slides, notes and study guide, then say which course and exams. It copies this template into a new `<course>-study` repo, fills it from your materials, validates it and publishes it.

By hand:

1. Copy this repo, then delete `mt1/`, `mt2/` and `assets/demos/parallel-*.js`.
2. Edit `course.js`: course code, name and slug, plus one entry per exam (id, label, date, topics, practice-exam length and time, optional review exercises).
3. `node tools/new-exam.js <id>` for each exam. This creates the folder with every page and skeleton data.
4. Fill in `index.html` (hero and "About the exam"), `read.html`, `review.html` and `data/*.js`.
5. `node tools/validate.js` until there are 0 errors, then `python3 tools/smoke.py` (clicks through every page in a headless browser).
6. Preview with `python3 -m http.server 8000` and open http://localhost:8000.

## Layout

```
index.html              course home: next exam, every exam with a countdown, course facts (built from course.js)
course.js               all course settings: exams, dates, topics, exam length and time, page text
assets/style.css        the whole look (light and dark)
assets/common.js        engine: header and exam switch, theme, storage, charts, scoring
assets/demokit.js       building blocks and registry for interactive demos
assets/demos/*.js       a course's demos (one or more files per course)
assets/pages/*.js       behaviour of each page type (home, read, review, flashcards, quiz, exam, hub)
<exam id>/              one folder per exam: index, read, review?, flashcards, quiz, exam
<exam id>/data/         flashcards.js, bank.js, exam.js, review.js?
tools/new-exam.js       create an exam folder, or refresh its page shells
tools/validate.js       check config, data, links, demos and question quality
tools/smoke.py          headless-browser test of every page, demo, quiz topic and exam version
```

`flashcards.html`, `quiz.html` and `exam.html` are generated shells: `node tools/new-exam.js --all` rewrites them, so don't hand-edit them. Their text comes from `course.js` (`copy`, `exam`).

## Data

**Question** (`data/bank.js` → `window.QUIZ_BANK`, `data/exam.js` → `window.EXAM_A`, `data/review.js` appends to the bank):

```js
{ id: 'b12', topic: 'sync', kind: 'code',            // kind: concept | calc | code | graph
  ctx: 'Optional scenario shown above the question.',
  q: 'What does this print?', code: `int x = 1; ...`, // or chart: {...}
  options: ['...', '...', '...', '...'],              // 2–5; shuffled when shown
  answer: 2,                                          // or [0, 3] for select-all-that-apply
  why: 'Why it\'s right, and why the tempting wrong options fail.' }
```

Wrap code words in backticks and key words in `**bold**`. Select-all questions get partial credit, and any wrong pick scores 0. Ids must be unique across the bank and Exam A.

**Chart** (for `kind: 'graph'`): `{ type: 'line', title, note?, xLabel, yLabel, yMax, x: [...], series: [{ name, values, style: 'accent'|'muted'|'reference', labels?: 'above'|'below' }] }`, or `type: 'box'` with `groups: [{ label, min, q1, med, q3, max }]`, or `type: 'hist'` with `bins` and `counts`.

**Flashcard** (`data/flashcards.js` → `window.FLASHCARDS`): `{ topic, front, back }`.

**Review exercise** (`review.html`): a `.ex` block with a unique `data-ex`, a prompt, and a `<details>` worked solution. Set `review.exercises` in `course.js` to the number of blocks. Questions built from the exercises use the review topic, which also turns on Exam C.

## Demos

On a Read page, `<div class="demo" data-demo="name"></div>` is mounted by a function that a demo file registers:

```js
(function () {
  const { shell, btn, modes, transport, slider, select, svg, txt, tc } = window.DemoKit;
  function name(root) {
    const ui = shell(root, 'Title', 'One line on what to try.');   // ui.modes, ui.stage, ui.controls, ui.readout
    let step = 0;
    function render() { ui.stage.innerHTML = svg(680, 200, '...svg body...', 'label'); ui.readout.textContent = '...'; }
    transport(ui.controls, () => { step++; render(); return step < 10; }, () => { step = 0; render(); }, 400);
    render();
  }
  Object.assign(window.StudyDemos, { name });
})();
```

The Read page loads `../assets/demokit.js`, then the demo files it uses. Colours come from CSS variables (`var(--accent)`, `var(--t0)`…`var(--t3)`, `var(--ink)`, `var(--rule)`), so demos work in dark mode. `assets/demos/parallel-*.js` hold 17 full examples.

## Deploy to GitHub Pages

Push to a repo, then go to **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. Include the empty `.nojekyll`. The site appears at `https://<user>.github.io/<repo>/`.

Progress (known cards, best quiz scores, exam history, an exam in progress) is saved in the browser's local storage, separately for each course and exam. Nothing is sent anywhere. The fonts are Atkinson Hyperlegible and JetBrains Mono from Google Fonts, with system fonts as the offline fallback.
