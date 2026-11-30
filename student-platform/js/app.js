/* app.js - shared navigation, common UI and page initialization */
(() => {
  'use strict';
  const body = document.body, root = body.dataset.root || '', page = body.dataset.page || '';
  const NAV = [['home', 'Home', 'index.html'], ['intro', 'Introduction', 'pages/introduction.html'], ['lesson-1', 'Lesson 1', 'pages/lesson-1.html'],
    ['lesson-2', 'Lesson 2', 'pages/lesson-2.html'], ['exam', 'Final Exam', 'pages/final-exam.html'], ['progress', 'Progress', 'pages/progress.html']];

  function buildChrome() {
    const h = document.getElementById('site-header');
    if (h) {
      h.innerHTML = `<div class="container header-inner"><a class="brand" href="${root}index.html">What Is Information?</a>
        <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <nav id="site-nav" aria-label="Main">${NAV.map(([k, t, u]) => `<a href="${root}${u}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div>`;
      const btn = h.querySelector('.nav-toggle'), nav = h.querySelector('nav');
      btn.addEventListener('click', () => { const open = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', open); });
    }
    const f = document.getElementById('site-footer');
    if (f) f.innerHTML = '<div class="container">What Is Information? · Programming and Artificial Intelligence / ICT · First year of secondary school</div>';
    document.querySelectorAll('[data-objectives]').forEach(ul => { ul.innerHTML = Lessons.OBJECTIVES.map(o => `<li>${o}</li>`).join(''); });
  }

  function statusBadge(ok, yes, no) { return `<span class="badge ${ok ? 'ok' : 'idle'}">${ok ? yes : no}</span>`; }

  function renderHomeProgress() {
    const el = document.getElementById('home-progress');
    if (!el) return;
    const s = Progress.summary();
    el.innerHTML = `<p><strong>${s.percent}%</strong> complete · ${s.status}</p><progress max="100" value="${s.percent}" aria-label="Overall progress"></progress>`;
    [1, 2].forEach(n => { const b = document.getElementById('lesson-status-' + n); if (b) b.innerHTML = statusBadge(s.data.lessons[n].completed, 'Completed', 'Not completed'); });
  }

  function renderProgressPage() {
    const el = document.getElementById('progress-root');
    if (!el) return;
    const s = Progress.summary(), d = s.data, ex = d.exam;
    const lessonRow = n => { const l = d.lessons[n];
      return `<tr><td>Lesson ${n}: ${Lessons.META[n].title}</td><td>${statusBadge(l.completed, 'Completed', 'Not completed')}</td><td>${l.quiz ? `${l.quiz.score} / ${l.quiz.total} (${l.quiz.pct}%)` : 'No quiz result yet'}</td></tr>`; };
    el.innerHTML = `<section class="card"><h2>Overall progress</h2><p><strong>${s.percent}%</strong> (${s.done} of ${s.total} steps) · Status: <strong>${s.status}</strong></p>
      <progress max="100" value="${s.percent}" aria-label="Overall progress"></progress>
      <p class="muted">Steps: complete Lesson 1, complete Lesson 2, and pass the final exam (${Progress.PASS_MARK}%). A lesson is completed when you submit its quiz.</p></section>
      <section class="card"><h2>Lessons and quizzes</h2><div class="table-wrap"><table><thead><tr><th>Lesson</th><th>Status</th><th>Quiz result</th></tr></thead><tbody>${lessonRow(1)}${lessonRow(2)}</tbody></table></div></section>
      <section class="card"><h2>Final examination</h2>${ex ? `<p>Latest score: <strong>${ex.score} / ${ex.total} (${ex.pct}%)</strong> · ${statusBadge(ex.passed, 'Passed', 'Not passed yet')}</p><p class="muted">Attempts: ${ex.attempts || 1}</p>` : '<p>You have not taken the final examination yet.</p>'}
      <a class="btn btn-ghost" href="final-exam.html">${ex ? 'Retake the exam' : 'Go to the exam'}</a></section>
      <div class="btn-row"><a class="btn" href="../index.html">Back to home</a><button type="button" class="btn btn-danger" id="reset-progress">Reset my progress</button></div>`;
    document.getElementById('reset-progress').addEventListener('click', () => {
      if (window.confirm('Reset all saved progress, quiz results, and exam results? This cannot be undone.')) { Progress.reset(); renderProgressPage(); }
    });
  }

  buildChrome();
  renderHomeProgress();
  renderProgressPage();
  const lessonRoot = document.getElementById('lesson-root');
  if (lessonRoot) Lessons.renderPage(lessonRoot);
  const examRoot = document.getElementById('exam-root');
  if (examRoot) Quizzes.mountExam(examRoot);
})();
