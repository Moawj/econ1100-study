#!/usr/bin/env node
/* Check the whole site:  node tools/validate.js
   Errors (exit code 1) break a page; warnings are worth fixing before you publish. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const errors = [], warnings = [];
const err = m => errors.push(m), warn = m => warnings.push(m);
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = p => fs.existsSync(path.join(ROOT, p));

/* ---------- course.js ---------- */
const box = { window: {} };
try { vm.runInNewContext(read('course.js'), box); } catch (e) { console.error('course.js does not run: ' + e.message); process.exit(1); }
const COURSE = box.window.COURSE;
if (!COURSE) { console.error('course.js must set window.COURSE'); process.exit(1); }
if (!COURSE.code) err('course.js: code is missing');
if (!Array.isArray(COURSE.exams) || !COURSE.exams.length) err('course.js: exams must be a non-empty array');
const seen = new Set();
(COURSE.exams || []).forEach((e, i) => {
  const at = 'course.js exams[' + i + ']';
  if (!/^[a-z0-9-]+$/.test(e.id || '')) err(at + ': id must be lowercase letters, digits or dashes');
  if (seen.has(e.id)) err(at + ': duplicate id ' + e.id);
  seen.add(e.id);
  if (!e.label) err(at + ': label is missing');
  if (!e.date || isNaN(new Date(e.date))) err(at + ': date is missing or not an ISO date');
  else if (!/[+-]\d\d:\d\d$|Z$/.test(e.date)) warn(at + ': date has no time zone offset, so the countdown uses the visitor\'s zone');
  if (!e.topics || !Object.keys(e.topics).length) err(at + ': topics is empty');
  if (e.questions !== undefined && !(e.questions > 0)) err(at + ': questions must be a positive number');
  if (e.minutes !== undefined && !(e.minutes > 0)) err(at + ': minutes must be a positive number');
  if (e.review) {
    const t = e.review.topic || 'review';
    if (!e.topics || !e.topics[t]) err(at + ': review.topic "' + t + '" must also be a key in topics');
  }
});
const dates = (COURSE.exams || []).map(e => new Date(e.date).getTime());
if (dates.some((d, i) => i && d < dates[i - 1])) warn('course.js: exams are not in date order (the next-exam banner follows list order)');

/* ---------- each exam ---------- */
const KINDS = ['concept', 'calc', 'code', 'graph'];
const CHARTS = ['line', 'hist', 'box', 'diagram'];

function loadData(dir, files) {
  const w = {};
  const ctx = { window: w, console };
  for (const f of files) {
    const p = dir + '/data/' + f;
    if (!exists(p)) continue;
    try { vm.runInNewContext(read(p), ctx); } catch (e) { err(p + ' does not run: ' + e.message); }
  }
  return w;
}

function checkQuestion(q, where, topics, ids) {
  const at = where + ' ' + (q && q.id ? q.id : '(no id)');
  if (!q || typeof q !== 'object') { err(where + ': not an object'); return; }
  if (!q.id) err(at + ': id is missing');
  else if (ids.has(q.id)) err(at + ': duplicate id');
  else ids.add(q.id);
  if (!topics[q.topic]) err(at + ': topic "' + q.topic + '" is not in course.js');
  if (KINDS.indexOf(q.kind) < 0) err(at + ': kind must be one of ' + KINDS.join(', '));
  if (typeof q.q !== 'string' || !q.q.trim()) err(at + ': q is missing');
  if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5) err(at + ': options must be 2 to 5 strings');
  else {
    if (q.options.some(o => typeof o !== 'string' || !o.trim())) err(at + ': every option must be non-empty text');
    if (new Set(q.options).size !== q.options.length) err(at + ': two options are identical');
    const n = q.options.length;
    if (Array.isArray(q.answer)) {
      if (!q.answer.length || q.answer.some(a => !Number.isInteger(a) || a < 0 || a >= n)) err(at + ': answer array has an index out of range');
      if (new Set(q.answer).size !== q.answer.length) err(at + ': answer array repeats an index');
    } else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= n) err(at + ': answer must be an option index (0 to ' + (n - 1) + ')');
    if (!Array.isArray(q.answer) && n > 4) warn(at + ': single-answer question with 5 options; keys A–D won\'t reach the fifth');
  }
  if (typeof q.why !== 'string' || q.why.trim().length < 15) err(at + ': why (the explanation) is missing or too short');
  if (q.kind === 'code' && !q.code && !(q.ctx && /`/.test(q.ctx)) && !/`/.test(q.q)) warn(at + ': kind is code but there is no code');
  if (q.kind === 'graph' && !q.chart) warn(at + ': kind is graph but there is no chart');
  if (q.chart && CHARTS.indexOf(q.chart.type) < 0) err(at + ': chart.type must be ' + CHARTS.join(', '));
  if (q.chart && !q.chart.title) err(at + ': chart.title is missing');
  if (q.chart && q.chart.type === 'diagram' && !(q.chart.lines && q.chart.lines.length && q.chart.x && q.chart.y)) err(at + ': diagram needs lines, x and y ranges');
  const text = [q.q, q.ctx || '', q.why || ''].concat(q.options || []).join(' ');
  if ((text.match(/`/g) || []).length % 2) warn(at + ': odd number of backticks');
  if (/\bTODO\b/.test(text)) warn(at + ': still has TODO text');
}

/* The right answer shouldn't stand out as the longest option. */
function lengthBias(qs, where) {
  const single = qs.filter(q => Array.isArray(q.options) && !Array.isArray(q.answer) && q.options.length >= 3);
  if (single.length < 10) return;
  const longest = single.filter(q => {
    const L = q.options.map(o => o.length), a = L[q.answer];
    return L.every((l, i) => i === q.answer || l < a * 0.85);
  }).length;
  const pct = Math.round(100 * longest / single.length);
  if (pct > 30) warn(where + ': in ' + pct + '% of single-answer questions the right option is clearly the longest. Balance option lengths so length doesn\'t give it away.');
  const pos = [0, 0, 0, 0, 0];
  single.forEach(q => { pos[q.answer]++; });
  /* Options are shuffled on screen, so answer position doesn't matter; nothing to check there. */
}

function demoNames(file) {
  const names = new Set();
  const s = read(file);
  const re = /Object\.assign\(window\.StudyDemos\s*,\s*\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(s))) m[1].split(',').map(x => x.trim().split(':')[0].trim()).filter(Boolean).forEach(n => names.add(n));
  return names;
}

function localRefs(file) {
  const s = read(file).replace(/<!--[\s\S]*?-->/g, ''), dir = path.dirname(file), refs = [];
  const re = /(?:src|href)="([^"]+)"/g;
  let m;
  while ((m = re.exec(s))) {
    const u = m[1];
    if (/^(https?:|data:|mailto:|#)/.test(u)) continue;
    refs.push(path.normalize(path.join(dir, u.split('#')[0].split('?')[0])));
  }
  return refs;
}

for (const e of COURSE.exams || []) {
  const dir = e.id, topics = e.topics || {};
  const reviewTopic = e.review ? (e.review.topic || 'review') : null;
  const pages = ['index.html', 'read.html', 'flashcards.html', 'quiz.html', 'exam.html'].concat(e.review ? ['review.html'] : []);
  for (const p of pages) {
    const f = dir + '/' + p;
    if (!exists(f)) { err(f + ' is missing (run: node tools/new-exam.js ' + e.id + ')'); continue; }
    const s = read(f);
    if (s.indexOf('data-exam="' + e.id + '"') < 0) err(f + ': <html> needs data-exam="' + e.id + '"');
    if (s.indexOf('../course.js') < 0) err(f + ': must load ../course.js before ../assets/common.js');
    for (const r of localRefs(f)) if (!exists(r)) err(f + ': links to missing file ' + r);
    if (/\bTODO\b/.test(s)) warn(f + ': still has TODO text');
  }
  if (!e.review && exists(dir + '/review.html')) warn(dir + '/review.html exists but course.js has no review for ' + e.id + ', so it isn\'t in the nav');

  const w = loadData(dir, ['flashcards.js', 'bank.js', 'review.js', 'exam.js']);
  const cards = w.FLASHCARDS, bank = w.QUIZ_BANK, examA = w.EXAM_A || [];
  if (!Array.isArray(cards)) err(dir + '/data/flashcards.js must set window.FLASHCARDS to an array');
  if (!Array.isArray(bank)) err(dir + '/data/bank.js must set window.QUIZ_BANK to an array');
  if (!Array.isArray(cards) || !Array.isArray(bank)) continue;

  const fronts = new Set();
  cards.forEach((c, i) => {
    const at = dir + ' flashcard ' + (i + 1);
    if (!topics[c.topic]) err(at + ': topic "' + c.topic + '" is not in course.js');
    if (!c.front || !c.back) err(at + ': front and back are both required');
    const k = c.topic + ':' + c.front;
    if (fronts.has(k)) err(at + ': duplicate card "' + c.front + '" (progress is keyed by topic + front)');
    fronts.add(k);
    if (/\bTODO\b/.test(c.front + c.back)) warn(at + ': still has TODO text');
  });

  const ids = new Set();
  bank.forEach(q => checkQuestion(q, dir + ' bank', topics, ids));
  examA.forEach(q => checkQuestion(q, dir + ' Exam A', topics, ids));
  lengthBias(bank.concat(examA), dir);

  const N = e.questions || 50;
  if (bank.length < N) err(dir + ': quiz bank has ' + bank.length + ' questions but Exam B needs ' + N);
  if (examA.length && examA.length !== N) warn(dir + ': Exam A has ' + examA.length + ' questions; course.js says the exam has ' + N);
  if (!examA.length) warn(dir + ': Exam A (data/exam.js) is empty, so only Exam B is offered');
  for (const t of Object.keys(topics)) {
    const nq = bank.filter(q => q.topic === t).length, nc = cards.filter(c => c.topic === t).length;
    if (nq < 5) warn(dir + ': topic "' + t + '" has only ' + nq + ' quiz questions (aim for 10+)');
    if (t !== reviewTopic && nc < 3) warn(dir + ': topic "' + t + '" has only ' + nc + ' flashcards');
  }

  /* Read page: TOC targets and demos. */
  if (exists(dir + '/read.html')) {
    const s = read(dir + '/read.html');
    const toc = (s.match(/<nav class="toc"[\s\S]*?<\/nav>/) || [''])[0];
    const targets = [...toc.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
    for (const t of targets) if (s.indexOf('id="' + t + '"') < 0) err(dir + '/read.html: table of contents links to #' + t + ' but no element has that id');
    const used = [...s.matchAll(/data-demo="([^"]+)"/g)].map(m => m[1]);
    const files = [...s.matchAll(/<script src="\.\.\/(assets\/demos\/[^"]+)"/g)].map(m => m[1]);
    const have = new Set();
    files.forEach(f => { if (exists(f)) demoNames(f).forEach(n => have.add(n)); });
    if (used.length && s.indexOf('assets/demokit.js') < 0) err(dir + '/read.html uses demos but does not load ../assets/demokit.js');
    for (const u of used) if (!have.has(u)) err(dir + '/read.html: demo "' + u + '" is not registered by any demo file the page loads');
  }

  /* Review page: exercise count matches course.js. */
  if (e.review && exists(dir + '/review.html')) {
    const s = read(dir + '/review.html');
    const exs = [...s.matchAll(/class="ex(?: [^"]*)?" data-ex="([^"]+)"/g)].map(m => m[1]);
    if (new Set(exs).size !== exs.length) err(dir + '/review.html: two exercises share a data-ex value');
    if (e.review.exercises !== exs.length) err(dir + '/review.html has ' + exs.length + ' exercises but course.js review.exercises is ' + e.review.exercises);
    if (!bank.some(q => q.topic === reviewTopic)) warn(dir + ': no quiz questions use the review topic "' + reviewTopic + '", so Exam C is hidden');
  }

  console.log(e.id + ': ' + cards.length + ' flashcards, ' + bank.length + ' quiz questions (' + bank.filter(q => Array.isArray(q.answer)).length + ' select-all), ' + examA.length + ' in Exam A');
}

/* Demo files parse. */
if (exists('assets/demos')) for (const f of fs.readdirSync(path.join(ROOT, 'assets/demos'))) {
  if (!f.endsWith('.js')) continue;
  try { new vm.Script(read('assets/demos/' + f)); } catch (e) { err('assets/demos/' + f + ' does not parse: ' + e.message); }
}
for (const r of localRefs('index.html')) if (!exists(r)) err('index.html: links to missing file ' + r);

warnings.forEach(m => console.log('warning: ' + m));
errors.forEach(m => console.log('ERROR: ' + m));
console.log(errors.length + ' errors, ' + warnings.length + ' warnings');
process.exit(errors.length ? 1 : 0);
