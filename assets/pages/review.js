/* Review exercises: each .ex[data-ex] has a Done checkbox; progress is saved per browser. */
  (function () {
    const S = window.Study;
    const exs = Array.from(document.querySelectorAll('.ex'));
    let done = new Set(S.store.get('reviewDone', []));
    function update() {
      exs.forEach(ex => { const on = done.has(ex.dataset.ex); ex.classList.toggle('is-done', on); ex.querySelector('.ex-done input').checked = on; });
      const n = exs.filter(ex => done.has(ex.dataset.ex)).length;
      document.getElementById('done-count').textContent = n + ' of ' + exs.length;
      document.getElementById('done-bar').style.width = (100 * n / exs.length) + '%';
    }
    exs.forEach(ex => ex.querySelector('.ex-done input').addEventListener('change', e => {
      if (e.target.checked) done.add(ex.dataset.ex); else done.delete(ex.dataset.ex);
      S.store.set('reviewDone', Array.from(done)); update();
    }));
    update();

    /* "Quiz me on these (N questions)": count the review-topic questions when the bank is loaded. */
    const quizLink = document.getElementById('review-quiz');
    if (quizLink && window.QUIZ_BANK && S.hasReview) {
      const t = S.CFG.review.topic || 'review';
      const n = window.QUIZ_BANK.filter(q => q.topic === t).length;
      quizLink.href = 'quiz.html?topic=' + encodeURIComponent(t) + '&all=1';
      quizLink.textContent = 'Quiz me on these (' + n + ' questions)';
      quizLink.hidden = n === 0;
    }
  })();
  
