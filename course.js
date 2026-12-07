/* Course settings. Everything course-specific that isn't page content lives here.
   Each exam has its own folder named by its id (mt1/, mt2/, final/ ...) with the same set of pages.
   After adding or renaming an exam, run:  node tools/new-exam.js <id>   (creates or refreshes its folder)
   and check everything with:             node tools/validate.js

   Exam fields
     id          folder name and storage key: lowercase letters, digits, dashes
     label       shown in the header switch and titles: 'Midterm 1', 'Final'
     date        ISO date with the local offset: '2026-12-12T00:00:00-05:00' (the countdown counts to this)
     dateText    optional; otherwise built from date, e.g. 'Thursday, December 12'
     format      one line for the course hub and the exam's home hero
     blurb       one line for the course hub's exam list
     banner      optional; shown on the previous exam's home once that exam has passed
     questions   practice exam length (default 50)
     minutes     practice exam time limit (default 60)
     topics      { key: 'Topic name' } in teaching order; every question, flashcard and Read section uses these keys
     review      optional; adds the Review page and Exam C:
                 { exercises: <number of .ex blocks on review.html>, topic: '<topic key of questions built from them>' }
     copy        optional intro text: { flashcards: '...', quiz: '...' }
     exam        optional practice-exam text: { desc, labelA, labelB, labelC, noteA, noteB, noteC, rules: [...] }
*/
window.COURSE = {
  code: 'ECON*1100',
  name: 'Introductory Macroeconomics',
  term: 'Fall 2026',
  slug: 'econ1100',
  facts: [
    ['Textbook', 'Hubbard, O\'Brien, Serletis and Childs, Macroeconomics, 4th Canadian edition.'],
    ['Exams', 'The final: 80 multiple-choice questions, closed book, basic calculator. Reading, flashcards, topic quizzes and a timed practice exam.'],
    ['Built from', 'Your master curriculum map of the 210 professor-selected practice questions (Sets 1–5), plus the supplemental map for Chapters 2, 3 and 14.'],
    ['Progress', 'Known cards, best quiz scores and exam history are saved in this browser only.']
  ],
  exams: [
    {
      id: 'final',
      label: 'Final',
      date: '2026-12-10T00:00:00-05:00',
      format: '80 multiple-choice questions in 2 hours. Closed book and closed notes; a basic calculator is allowed. All assigned readings except Chapter 15.',
      blurb: 'Trade-offs and markets, GDP, unemployment and inflation, growth, AE and AD–AS, money and banking, monetary and fiscal policy, Phillips curves, the open economy.',
      questions: 80,
      minutes: 120,
      topics: {
        intro: 'Economics and macroeconomics',
        ppf: 'Trade-offs and the PPF',
        markets: 'Demand, supply and equilibrium',
        gdp: 'Measuring GDP and national income',
        unemp: 'Unemployment',
        infl: 'Inflation and price indexes',
        saving: 'Growth rates, saving and the business cycle',
        growth: 'Long-run economic growth',
        ae: 'Aggregate expenditure and the multiplier',
        adas: 'Aggregate demand and aggregate supply',
        money: 'Money, banks and the Bank of Canada',
        monpol: 'Monetary policy',
        fiscal: 'Fiscal policy',
        phillips: 'Inflation, unemployment and expectations',
        open: 'The open economy'
      },
      copy: {
        flashcards: 'Definitions, formulas and cause-and-effect chains. Flip a card, then mark whether you knew it.',
        quiz: 'Pick a topic. You\'ll see whether each answer is right, and why, before moving on. Answer choices are shuffled every time.'
      },
      exam: {
        desc: '80 multiple-choice questions in 120 minutes, built like the real final: definitions, calculations, graph reading and policy scenarios across Chapters 1–14.',
        labelA: 'Exam A: 80 new questions',
        labelB: 'Exam B: 80 drawn from the quiz bank',
        rules: [
          'The timer runs for 120 minutes and submits automatically at zero. That\'s 90 seconds per question.',
          'Like the real final: no notes, and only a basic calculator.',
          'Answer in any order. Flag questions to come back to them; the panel shows what\'s answered and flagged.',
          'Your answers are saved in this browser as you go, so a refresh won\'t lose them.',
          'You see your score, a topic breakdown and an explanation for every question when you submit.'
        ]
      }
    }
  ]
};
