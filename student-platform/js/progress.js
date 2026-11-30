/* progress.js - saving and reading student progress (localStorage) */
const Progress = (() => {
  const KEY = 'wii-progress-v1';
  const PASS_MARK = 70;
  const blank = () => ({ lessons: { 1: { completed: false, quiz: null }, 2: { completed: false, quiz: null } }, exam: null });
  const validResult = r => r && Number.isFinite(r.score) && Number.isFinite(r.total) && r.total > 0;

  function get() {
    const data = blank();
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (!saved || typeof saved !== 'object') return data;
      [1, 2].forEach(n => {
        const l = saved.lessons && saved.lessons[n];
        if (l && validResult(l.quiz)) { data.lessons[n].quiz = l.quiz; data.lessons[n].completed = l.completed === true; }
      });
      if (validResult(saved.exam)) data.exam = saved.exam;
    } catch (e) { /* missing or corrupted data: start fresh */ }
    return data;
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; }
  }

  const pct = (score, total) => Math.round((score / total) * 100);

  // A lesson counts as completed once its quiz has been submitted.
  function saveQuiz(n, score, total) {
    const d = get();
    d.lessons[n] = { completed: true, quiz: { score, total, pct: pct(score, total), at: new Date().toISOString() } };
    return save(d);
  }

  function saveExam(score, total) {
    const d = get();
    const p = pct(score, total);
    d.exam = { score, total, pct: p, passed: p >= PASS_MARK, attempts: (d.exam ? d.exam.attempts || 1 : 0) + 1, at: new Date().toISOString() };
    return save(d);
  }

  // Three steps: Lesson 1 done, Lesson 2 done, exam passed.
  function summary() {
    const d = get();
    const steps = [d.lessons[1].completed, d.lessons[2].completed, !!(d.exam && d.exam.passed)];
    const done = steps.filter(Boolean).length;
    const started = done > 0 || !!d.exam;
    return { data: d, done, total: 3, percent: Math.round((done / 3) * 100),
      status: done === 3 ? 'Completed' : started ? 'In progress' : 'Not started' };
  }

  function reset() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }

  return { PASS_MARK, get, saveQuiz, saveExam, summary, reset };
})();
