/* lessons.js - lesson content, metadata and objectives */
const Lessons = (() => {
  const OBJECTIVES = [
    'Explain the difference between data, information, and knowledge.',
    'Describe the characteristics of information: persistence, reproducibility, and propagation.',
    'Tell primary information from secondary information, and explain cross-checking.',
    'Name the types of media and explain media literacy.',
    'Explain information ethics and the rights and responsibilities of people who share information online.',
    'Recognize the risks of geotagging, rumors, social media, and other online problems.'
  ];

  const META = {
    1: { title: 'Information and Media', href: 'lesson-1.html', summary: 'Learn what data, information, and knowledge are, how information behaves, and how media carry it.' },
    2: { title: 'Information Ethics', href: 'lesson-2.html', summary: 'Learn how to behave responsibly when you share information and use social media.' }
  };

  const tf = (q, truth, explain, hint) => ({ q, options: ['True', 'False'], answer: truth ? 0 : 1, explain, hint, tag: 'True or False' });
  const SC = 'Scenario';

  const CONTENT = {
    1: [
      { title: '1. Data', html: `<p><strong>Data</strong> are facts represented using numbers, characters, or symbols.</p>
        <p>Example: a thermometer shows <em>31</em>, and a humidity sensor shows <em>40%</em>. These raw values are data. On their own they do not tell you what to do.</p>`, activities: [] },
      { title: '2. Information', html: `<p><strong>Information</strong> is something that has meaning or value for the person who receives it, and it can be a basis for decision-making.</p>
        <p>Example: a weather forecast saying “Rain is likely tomorrow” gives meaning to weather data. It helps you decide whether to take an umbrella.</p>
        <p>Unlike an object, information has <strong>no form</strong>. Its meaning or value can also change depending on who receives it.</p>`, activities: [] },
      { title: '3. Characteristics of information', html: `<p>Information has three important characteristics:</p>
        <ul><li><strong>Persistence:</strong> once information is created, it cannot be completely erased.</li>
        <li><strong>Reproducibility:</strong> information can be copied easily, in large quantities.</li>
        <li><strong>Propagation:</strong> information is easy to convey and spread, through mass media such as newspapers and television, and through the internet.</li></ul>`,
        activities: [{ type: 'match', q: 'Match each situation to the characteristic it shows.', choices: ['Persistence', 'Reproducibility', 'Propagation'],
          items: [['A commercial music CD can be copied many times (which is not allowed for sharing).', 'Reproducibility'], ['An email can be sent instantly to another country.', 'Propagation'], ['A rumor about a person can stay around indefinitely.', 'Persistence']],
          explain: 'Copying is reproducibility, fast spreading is propagation, and never fully disappearing is persistence.' }] },
      { title: '4. Knowledge', html: `<p><strong>Knowledge</strong> is information that has been analyzed and organized (systematized) so that it helps solve problems.</p>
        <p>Weather example: temperature readings are <em>data</em>. A forecast built from them is <em>information</em>. Analysis of the lowest temperatures over 20 years, which shows that “it often rains in May and June every year,” is <em>knowledge</em>.</p>`,
        activities: [{ type: 'match', q: 'Is each item data, information, or knowledge?', choices: ['Data', 'Information', 'Knowledge'],
          items: [['Temperature and humidity values', 'Data'], ['Analysis results of temperature and humidity over the past 10 years', 'Knowledge'], ['A weather forecast', 'Information']],
          explain: 'Raw values are data; meaningful forecasts are information; analyzed and organized results are knowledge.' },
          tf('Information has a form, just like an object.', false, 'Information has no form. That is one difference between information and objects.', 'Think about whether you can hold information in your hand.')] },
      { title: '5. Primary and secondary information', html: `<ul><li><strong>Primary information</strong> is obtained through your own direct experience, or through research and experiments you do yourself. Examples: experiment reports, survey results.</li>
        <li><strong>Secondary information</strong> is not obtained directly by you. You receive it through a third party. Examples: books, newspapers, television.</li></ul>`,
        activities: [{ type: 'match', q: 'Primary or secondary information?', choices: ['Primary', 'Secondary'],
          items: [['Results of a questionnaire you gave to your classmates', 'Primary'], ['A newspaper article about someone else’s survey', 'Secondary'], ['Your own science experiment report', 'Primary'], ['A television program', 'Secondary']],
          explain: 'If you collected it yourself, it is primary. If it came through someone else, it is secondary.' }] },
      { title: '6. Cross-checking information', html: `<p>Secondary information can differ from the original information, or may have someone’s interpretation added to it. So we compare the information we get with other information from several perspectives to judge how accurate and reliable it is. This is called <strong>cross-checking</strong>.</p>`,
        activities: [{ q: 'Two websites give different numbers for the same event. What is the best next step?', options: ['Believe the first website you opened', 'Compare them with other sources to judge accuracy', 'Believe the website with more colors', 'Ignore both and guess'], answer: 1, tag: SC,
          explain: 'Comparing several sources is cross-checking.', hint: 'Look for a way to judge accuracy and reliability.' }] },
      { title: '7. Media', html: `<p><strong>Media</strong> are the means used to convey information to people. There are three types:</p>
        <table><thead><tr><th>Type</th><th>Purpose</th><th>Examples</th></tr></thead><tbody>
        <tr><td>Expression media</td><td>Express information</td><td>Text, images, audio, video</td></tr>
        <tr><td>Transmission media</td><td>Carry information between people</td><td>Television, radio, newspapers, books, telephone, internet</td></tr>
        <tr><td>Recording media</td><td>Record and store information</td><td>Paper, USB drives, DVDs, cloud storage</td></tr></tbody></table>`,
        activities: [{ type: 'match', q: 'Classify each medium.', choices: ['Expression', 'Transmission', 'Recording'],
          items: [['Television', 'Transmission'], ['Cloud storage', 'Recording'], ['A photograph', 'Expression'], ['The internet', 'Transmission'], ['Text characters', 'Expression'], ['A book', 'Transmission']],
          explain: 'Expression shows information, transmission carries it, recording stores it.' }] },
      { title: '8. Media literacy', html: `<p><strong>Media literacy</strong> is the ability to interpret information obtained from media accurately. It means understanding the meaning and characteristics of media, not just accepting everything you see or hear.</p>`,
        activities: [{ q: 'Which statement best describes media literacy?', options: ['Accepting media information without question', 'Understanding media and interpreting information accurately', 'Recording videos for television', 'Editing information to match the sender’s wishes'], answer: 1,
          explain: 'Media literacy is understanding media and accurately interpreting what they tell us.', hint: 'The key words are “accurately interpret”.' }] }
    ],
    2: [
      { title: '1. What is information ethics?', html: `<p><strong>Information ethics</strong> means the foundational concepts and attitudes needed for appropriate activities in the information society. This applies <em>whether or not there is a law</em>.</p>
        <p>Even if something is not prohibited, you should still avoid behavior that could hurt others.</p>`,
        activities: [tf('If a behavior is not prohibited by law, it is always fine to do online.', false, 'Information ethics applies regardless of laws. You should still avoid inappropriate behavior.', 'Remember: ethics applies with or without laws.')] },
      { title: '2. Information on the internet', html: `<p>Information on the internet <strong>spreads easily</strong> and, once spread, tends <strong>not to disappear</strong>. A comment or photo you post may be seen by many people and may stay available for a long time. Think before you post.</p>`,
        activities: [tf('Once information has spread on the internet, it is easy to remove completely.', false, 'Spread information tends not to disappear. This is persistence at work.', 'Think about persistence and propagation from Lesson 1.')] },
      { title: '3. Rights and responsibilities', html: `<p>When you share information you must not infringe on the rights of others:</p>
        <ul><li><strong>Copyright:</strong> do not publicly share images or videos that others hold the copyright to without permission.</li>
        <li><strong>Personal information:</strong> do not leak another person’s personal information on the internet.</li>
        <li><strong>Privacy:</strong> do not infringe on others’ privacy.</li>
        <li><strong>Online bullying:</strong> do not post comments that slander or defame others.</li></ul>
        <p>This applies even on anonymous sites.</p>`,
        activities: [{ q: 'Sara wants to post a famous singer’s music video on her channel. She did not make it. What should she do?', options: ['Post it, because everyone does', 'Not post it without the copyright holder’s permission', 'Post it only at night', 'Post it with her name on it'], answer: 1, tag: SC,
          explain: 'Sharing content that others hold the copyright to needs permission.', hint: 'Who owns the copyright?' },
          { q: 'A classmate’s embarrassing photo is in a group chat, and people are mocking them. What is the most responsible action?', options: ['Join in, because it is only a joke', 'Share it with more people', 'Do not join in or share it, and tell a trusted adult if it continues', 'Post a mean comment anonymously'], answer: 2, tag: SC,
          explain: 'Mocking someone is online bullying. Anonymous posting does not make it acceptable.', hint: 'Think about the real person on the other side.' }] },
      { title: '4. Geotagging', html: `<p>A <strong>geotag</strong> is location information (latitude and longitude) that can be embedded in photos and videos taken with smartphones. It is convenient for finding where a photo was taken, but it is risky: someone could identify your location, for example pinpoint your home from where a photo was taken.</p>`,
        activities: [{ q: 'Omar posts a photo taken in front of his house, with location information left on. What is the main risk?', options: ['The photo will look blurry', 'People may find out where he lives', 'His phone will run out of storage', 'There is no risk'], answer: 1, tag: SC,
          explain: 'Geotags can reveal exact locations, such as your home.', hint: 'Latitude and longitude show a place.' }] },
      { title: '5. Disinformation and rumors', html: `<p><strong>Disinformation</strong> is false information that is spread on purpose. A <strong>rumor</strong> is a baseless story. Never post or pass on either, even anonymously.</p>`,
        activities: [{ q: 'You get a message: “Schools are closed tomorrow! Forward to everyone!” It names no source. What should you do first?', options: ['Forward it right away', 'Check it against reliable sources before sharing', 'Post it publicly', 'Add a dramatic photo'], answer: 1, tag: SC,
          explain: 'Cross-checking from Lesson 1 helps you avoid spreading false information.', hint: 'Which skill from Lesson 1 helps you judge reliability?' }] },
      { title: '6. Social media', html: `<p><strong>Social media</strong> are services that provide online platforms where individuals can connect with each other. They are very convenient, but can cause trouble if used without care.</p>`,
        activities: [tf('Social media is nothing more than a dangerous tool that causes trouble.', false, 'Social media is a convenient way to connect. It becomes dangerous only if used improperly.', 'Is it dangerous in itself, or only when misused?')] },
      { title: '7. Risks and problems', html: `<ul><li><strong>Internet addiction:</strong> being so absorbed in the internet that it interferes with daily life.</li>
        <li><strong>Using a smartphone while walking:</strong> operating a phone while you walk.</li>
        <li><strong>Cybercrime:</strong> misuse of computers and networks for crime.</li>
        <li><strong>Identity theft:</strong> pretending to be someone to steal IDs or passwords.</li>
        <li><strong>Leakage of personal information:</strong> confidential personal information becoming known to a third party.</li></ul>`,
        activities: [{ type: 'match', q: 'Match each description to the problem.', choices: ['Internet addiction', 'Using a smartphone while walking', 'Cybercrime', 'Identity theft', 'Leakage of personal information'],
          items: [['Lina stays online all night and cannot control how much time she spends.', 'Internet addiction'], ['Ali looks at his phone screen while crossing the street.', 'Using a smartphone while walking'], ['Someone uses computers and networks to commit a crime.', 'Cybercrime'], ['A stranger pretends to be your school to get your password.', 'Identity theft'], ['Your private details become known to a third party.', 'Leakage of personal information']],
          explain: 'Each problem has its own definition. Knowing them helps you spot danger early.' }] }
    ]
  };

  function renderPage(root) {
    const n = +root.dataset.lesson, meta = META[n];
    root.innerHTML = `<h1>Lesson ${n}: ${meta.title}</h1><p class="lead">${meta.summary}</p>`;
    CONTENT[n].forEach(s => {
      const sec = document.createElement('section');
      sec.className = 'card';
      sec.innerHTML = `<h2>${s.title}</h2>${s.html}`;
      s.activities.forEach(a => { const d = document.createElement('div'); sec.appendChild(d); Activities.mount(d, a); });
      root.appendChild(sec);
    });
    const quiz = document.createElement('section');
    quiz.className = 'card';
    quiz.innerHTML = '<h2>Lesson quiz</h2><div id="quiz"></div>';
    root.appendChild(quiz);
    Quizzes.mountLesson(n, quiz.querySelector('#quiz'));
    const note = document.createElement('p');
    note.className = 'source-note';
    note.textContent = 'Definitions follow the course textbook (Programming and Artificial Intelligence, Chapter 1). Examples and scenarios were written for this platform.';
    root.appendChild(note);
  }

  return { OBJECTIVES, META, renderPage };
})();
