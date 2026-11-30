/* activities.js - interactive practice with immediate feedback */
const Activities = (() => {
  let uid = 0;
  const frame = (a, inner) => `<fieldset class="activity"><legend><span class="tag">${a.tag || 'Practice'}</span> ${a.q}</legend>${inner}<p class="feedback" role="status" aria-live="polite"></p></fieldset>`;

  function choice(el, a) {
    el.innerHTML = frame(a, `<div class="opts">${a.options.map((o, k) => `<button type="button" class="opt-btn" data-k="${k}">${o}</button>`).join('')}</div>`);
    const fb = el.querySelector('.feedback');
    el.querySelectorAll('.opt-btn').forEach(b => b.addEventListener('click', () => {
      const ok = +b.dataset.k === a.answer;
      el.querySelectorAll('.opt-btn').forEach(x => x.classList.remove('is-right', 'is-wrong'));
      b.classList.add(ok ? 'is-right' : 'is-wrong');
      fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.textContent = ok ? '✓ Correct. ' + a.explain : '✗ Not quite. ' + (a.hint || 'Re-read the section above.') + ' Try another answer.';
    }));
  }

  // Matching / classification: each item gets a drop-down list of categories.
  function match(el, a) {
    const id = 'm' + (++uid);
    el.innerHTML = frame(a, a.items.map((it, k) => `<div class="match-row"><label for="${id}-${k}">${it[0]}</label>
      <select id="${id}-${k}"><option value="">Choose…</option>${a.choices.map(c => `<option>${c}</option>`).join('')}</select>
      <span class="row-fb"></span></div>`).join('') + '<button type="button" class="btn btn-small">Check answers</button>');
    const fb = el.querySelector('.feedback');
    el.querySelector('button').addEventListener('click', () => {
      let right = 0;
      a.items.forEach((it, k) => {
        const sel = el.querySelector(`#${id}-${k}`), mark = sel.nextElementSibling;
        const ok = sel.value === it[1];
        if (ok) right++;
        mark.textContent = !sel.value ? '' : ok ? '✓' : '✗';
        mark.className = 'row-fb ' + (ok ? 'ok' : 'bad');
      });
      const all = right === a.items.length;
      fb.className = 'feedback ' + (all ? 'ok' : 'bad');
      fb.textContent = all ? '✓ All correct. ' + a.explain : `${right} of ${a.items.length} correct. Fix the items marked ✗ and check again.`;
    });
  }

  function mount(el, a) { (a.type === 'match' ? match : choice)(el, a); }
  return { mount };
})();
