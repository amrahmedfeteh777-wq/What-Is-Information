/* quizzes.js - lesson quizzes, final exam, scoring and feedback */
const Quizzes = (() => {
  const tf = (q, truth, explain) => ({ q, options: ['True', 'False'], answer: truth ? 0 : 1, explain });

  const LESSON_QUIZZES = {
    1: [
      { q: 'Which of these is data?', options: ['A forecast saying rain is likely', 'A temperature reading of 31 °C', 'A rule found from 20 years of weather analysis', 'A newspaper'], answer: 1, explain: 'A raw value is data. The forecast is information, and the long-term rule is knowledge.' },
      { q: 'Which statement is NOT a characteristic of information?', options: ['It has a form just like an object', 'Its meaning or value can change with the recipient', 'It has persistence', 'It has propagation'], answer: 0, explain: 'Information has no form, unlike objects.' },
      { q: 'A song is copied thousands of times without losing quality. Which characteristic is this?', options: ['Persistence', 'Reproducibility', 'Propagation', 'Knowledge'], answer: 1, explain: 'Easy copying in large quantities is reproducibility.' },
      { q: 'You hand out a questionnaire to classmates and tally the answers. The results are…', options: ['Secondary information', 'Primary information', 'Media', 'A rumor'], answer: 1, explain: 'Information you collect yourself through research is primary information.' },
      { q: 'What is cross-checking?', options: ['Copying information from one source', 'Comparing information from several sources to judge accuracy and reliability', 'Deleting information', 'Recording information on a DVD'], answer: 1, explain: 'Cross-checking means comparing several sources or perspectives.' },
      { q: 'A USB drive is which type of media?', options: ['Expression media', 'Transmission media', 'Recording media', 'None of these'], answer: 2, explain: 'USB drives record and store information, so they are recording media.' },
      tf('Media literacy means accepting everything you see in the media without question.', false, 'Media literacy is the ability to interpret media information accurately.')
    ],
    2: [
      { q: 'What is information ethics?', options: ['A law about computers', 'The foundational concepts and attitudes for appropriate activities in the information society', 'A type of social media', 'A kind of cybercrime'], answer: 1, explain: 'It is about attitudes and concepts, and applies with or without laws.' },
      tf('You can post insulting comments on an anonymous bulletin board because no one will know.', false, 'Never post defamatory content, even anonymously.'),
      { q: 'What is a geotag?', options: ['A password for a photo', 'Latitude and longitude information embedded in photos and videos', 'A kind of virus', 'A social media account'], answer: 1, explain: 'Geotags can reveal where a photo was taken, even your home.' },
      { q: 'You find a funny photo of a classmate. What is the most responsible action?', options: ['Post it right away', 'Ask for their permission and think about their feelings first', 'Send it to everyone you know', 'Post it anonymously'], answer: 1, explain: 'Consider the other person’s rights and privacy before sharing.' },
      { q: 'Someone pretends to be a trusted organization to get your password. This is…', options: ['Identity theft', 'Internet addiction', 'A geotag', 'Reproducibility'], answer: 0, explain: 'Pretending to be someone to steal IDs or passwords is identity theft.' },
      { q: 'False information spread on purpose is called…', options: ['Knowledge', 'Disinformation', 'Primary information', 'Copyright'], answer: 1, explain: 'Deliberately spread false information is disinformation.' },
      tf('Information that has spread on the internet tends to disappear easily.', false, 'It tends not to disappear. Think before you post.')
    ]
  };

  const EXAM = [
    { q: 'A forecast says “Rain is likely tomorrow,” and helps you decide to take an umbrella. This is best called…', options: ['Data', 'Information', 'Knowledge', 'Media'], answer: 1, explain: 'Meaningful content that supports decisions is information.' },
    { q: 'Analysis of 20 years of weather shows that it often rains in May and June. This is…', options: ['Data', 'Information', 'Knowledge', 'A rumor'], answer: 2, explain: 'Analyzed and organized information that helps solve problems is knowledge.' },
    { q: 'A person copies a music CD and gives copies to friends. Which characteristic of information makes this so easy?', options: ['Persistence', 'Reproducibility', 'Propagation', 'Cross-checking'], answer: 1, explain: 'Easy copying is reproducibility. Copying a commercial CD to give away is also not allowed.' },
    tf('If you delete a false rumor you posted, it is guaranteed to be gone from everywhere.', false, 'Information tends not to disappear once spread (persistence).'),
    { q: 'A newspaper article describes a survey done by someone else. For you, this is…', options: ['Primary information', 'Secondary information', 'Expression media', 'Personal information'], answer: 1, explain: 'It came through a third party, so it is secondary information.' },
    { q: 'Two sources report different facts. What is the best way to decide which is more reliable?', options: ['Pick the one you like', 'Cross-check them with other sources', 'Pick the shorter one', 'Share both'], answer: 1, explain: 'Cross-checking compares several sources to judge accuracy.' },
    { q: 'Which of these is a recording medium?', options: ['Radio', 'Text', 'DVD', 'Telephone'], answer: 2, explain: 'DVDs store information. Radio and telephone are transmission media; text is expression media.' },
    { q: 'Karim posts a photo taken at his front door with location information turned on. What is the main risk?', options: ['The photo may become blurry', 'Others may work out where he lives', 'He will lose his password', 'It will break copyright'], answer: 1, explain: 'A geotag includes latitude and longitude, which can pinpoint a home.' },
    { q: 'A stranger pretends to be your school and asks for your password. This is a form of…', options: ['Internet addiction', 'Identity theft', 'Geotagging', 'Media literacy'], answer: 1, explain: 'Pretending to be someone to steal IDs or passwords is identity theft. Do not share passwords.' },
    tf('If something is not prohibited by law, you never need to worry about whether it is appropriate online.', false, 'Information ethics applies regardless of laws.'),
    { q: 'You get a message “Schools are closed tomorrow! Forward to all!” with no source. What should you do?', options: ['Forward it immediately', 'Check reliable sources before sharing', 'Post it publicly', 'Delete your account'], answer: 1, explain: 'Unverified messages can be rumors or disinformation. Cross-check before sharing.' },
    { q: 'Lina stays online all night and cannot control her usage, which affects her studies and sleep. This is…', options: ['Internet addiction', 'Cybercrime', 'A geotag', 'Reproducibility'], answer: 0, explain: 'Being so immersed that it interferes with daily life is internet addiction.' }
  ];

  const levelFeedback = p => p >= 90 ? 'Excellent work! You understand this material very well.'
    : p >= Progress.PASS_MARK ? 'Good job! You have a solid understanding. Review any missed questions below to improve.'
    : p >= 50 ? 'You are getting there. Read the explanations below, review the lessons, and try again.'
    : 'Please review the lessons and read the explanations below, then try again. You can do it!';

  // Shows one question at a time, then results with a review.
  function run(el, questions, opts) {
    let i = 0, answers = new Array(questions.length).fill(null);

    function showQuestion(msg) {
      const q = questions[i], last = i === questions.length - 1;
      el.innerHTML = `<p class="quiz-count">Question ${i + 1} of ${questions.length}</p>
        <progress max="${questions.length}" value="${i + 1}" aria-label="Quiz progress"></progress>
        <fieldset class="q"><legend>${q.q}</legend>${q.options.map((o, k) => `<label class="opt"><input type="radio" name="q" value="${k}"${answers[i] === k ? ' checked' : ''}> <span>${o}</span></label>`).join('')}</fieldset>
        <p class="feedback bad" role="alert">${msg || ''}</p>
        <div class="btn-row"><button type="button" class="btn btn-ghost" data-act="prev"${i === 0 ? ' disabled' : ''}>Previous</button>
        <button type="button" class="btn" data-act="${last ? 'submit' : 'next'}">${last ? 'Submit answers' : 'Next'}</button></div>`;
      el.querySelectorAll('input').forEach(r => r.addEventListener('change', () => { answers[i] = +r.value; }));
      el.querySelector('[data-act=prev]').onclick = () => { i--; showQuestion(); };
      const nx = el.querySelector('[data-act=next]');
      if (nx) nx.onclick = () => { if (answers[i] === null) return showQuestion('Choose an answer to continue.'); i++; showQuestion(); };
      const sb = el.querySelector('[data-act=submit]');
      if (sb) sb.onclick = () => {
        const miss = answers.indexOf(null);
        if (miss !== -1) { i = miss; return showQuestion('Please answer this question before submitting.'); }
        finish();
      };
    }

    function finish() {
      const score = answers.reduce((s, a, k) => s + (a === questions[k].answer ? 1 : 0), 0);
      const total = questions.length, p = Math.round((score / total) * 100);
      const saved = opts.onSubmit({ score, total, pct: p });
      const verdict = opts.exam ? (p >= Progress.PASS_MARK ? `<p class="feedback ok">✓ Passed (pass mark ${Progress.PASS_MARK}%)</p>` : `<p class="feedback bad">✗ Not passed yet (pass mark ${Progress.PASS_MARK}%)</p>`) : '';
      el.innerHTML = `<h3 id="result-title" tabindex="-1">Your score: ${score} / ${total} (${p}%)</h3>${verdict}<p>${levelFeedback(p)}</p>
        ${saved ? '' : '<p class="feedback bad">Your browser could not save this result, so it will not appear on the Progress page.</p>'}
        <ol class="review">${questions.map((q, k) => { const ok = answers[k] === q.answer; return `<li class="${ok ? 'ok' : 'bad'}"><strong>${q.q}</strong><br>
          ${ok ? '✓ Correct' : '✗ Your answer: ' + q.options[answers[k]]}<br>Correct answer: ${q.options[q.answer]}<br><em>${q.explain}</em></li>`; }).join('')}</ol>
        <div class="btn-row"><button type="button" class="btn btn-ghost" data-act="retake">Retake</button>${(opts.links || []).map(l => `<a class="btn" href="${l.href}">${l.label}</a>`).join('')}</div>`;
      el.querySelector('[data-act=retake]').onclick = () => { i = 0; answers = new Array(questions.length).fill(null); showQuestion(); };
      el.querySelector('#result-title').focus();
    }
    showQuestion();
  }

  function mountLesson(n, el) {
    const links = [n === 1 ? { href: 'lesson-2.html', label: 'Continue to Lesson 2' } : { href: 'final-exam.html', label: 'Go to the final examination' }];
    const prev = Progress.get().lessons[n].quiz;
    if (prev) el.insertAdjacentHTML('beforebegin', `<p class="feedback ok">Saved result: ${prev.score} / ${prev.total} (${prev.pct}%). You can retake the quiz or <a href="${links[0].href}">${links[0].label.toLowerCase()}</a>.</p>`);
    run(el, LESSON_QUIZZES[n], { links, onSubmit: r => Progress.saveQuiz(n, r.score, r.total) });
  }

  function mountExam(el) {
    const prev = Progress.get().exam;
    el.innerHTML = `<p>The exam has ${EXAM.length} questions covering both lessons. Answer one question at a time, then submit. The pass mark is ${Progress.PASS_MARK}%.</p>
      ${prev ? `<p class="feedback ${prev.passed ? 'ok' : 'bad'}">Last result: ${prev.score} / ${prev.total} (${prev.pct}%) - ${prev.passed ? 'passed' : 'not passed yet'}.</p>` : ''}
      <button type="button" class="btn" id="start-exam">${prev ? 'Retake the exam' : 'Start the exam'}</button>`;
    el.querySelector('#start-exam').onclick = () => run(el, EXAM, { exam: true, links: [{ href: 'progress.html', label: 'View my progress' }], onSubmit: r => Progress.saveExam(r.score, r.total) });
  }

  return { LESSON_QUIZZES, EXAM, mountLesson, mountExam };
})();
