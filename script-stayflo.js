const projects = [
  {
    sector: 'MORTGAGE / US HOME LENDING', title: 'A clearer path<br>to a new home.',
    description: 'Exploring how a complex loan workflow can feel more understandable, supportive and easier to move through.',
    focus: 'Loan workflow · Product design', approach: 'Research, prototyping & iteration', visual: 'visual-mortgage',
    label: 'PRODUCT CONCEPT', brand: 'h.', headline: 'Your next chapter<br>starts here.', copy: 'A more thoughtful way to move through the home loan journey.', cta: 'Explore your journey'
  },
  {
    sector: 'PROPERTY TECH / PERSONAL PROJECT', title: 'Less chaos.<br>More room to grow.',
    description: 'StayFLO helps independent PG and hostel owners bring tenants, rooms, rent, expenses and staff coordination into one manageable workflow.',
    focus: 'Property operations · Owner + tenant tools', approach: 'User interviews, product strategy & end-to-end design', visual: 'visual-stayflo', caseStudy: true,
    label: 'PERSONAL PROJECT', brand: 'StayFLO', headline: 'Run your place.<br>With clarity.', copy: 'A calmer way to manage everyday property work.', cta: 'View overview'
  },
  {
    sector: 'INSURANCE', title: 'Making insurance<br>easier to navigate.',
    description: 'An exploration of how clear language and a more considered journey can make a complex insurance experience feel simpler.',
    focus: 'Insurance · Experience design', approach: 'Journey mapping & prototyping', visual: 'visual-insurance',
    label: 'CUSTOMER EXPERIENCE', brand: 'GOODDAY', headline: 'Cover that<br>makes sense.', copy: 'Understand your options and feel good about what comes next.', cta: 'See your options'
  },
  {
    sector: 'SOCIAL SKILL LEARNING', title: 'Practice that<br>feels human.',
    description: 'A learning concept designed to make social skills easier to practise, reflect on and carry into everyday life.',
    focus: 'Social learning · Product design', approach: 'Experience design & iteration', visual: 'visual-learning',
    label: 'SOCIAL LEARNING', brand: 'little steps', headline: 'Small practice.<br>Real connection.', copy: 'Build everyday confidence with gentle, guided exercises.', cta: 'Try a practice'
  }
];

const tabs = [...document.querySelectorAll('.project-tab')];
const visual = document.querySelector('#project-visual');
function chooseProject(index) {
  const project = projects[index];
  tabs.forEach((tab, i) => {
    const active = i === index;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  document.querySelector('#project-sector').textContent = project.sector;
  document.querySelector('#project-index').textContent = `${String(index + 1).padStart(2, '0')} — 04`;
  document.querySelector('#project-title').innerHTML = project.title;
  document.querySelector('#project-description').textContent = project.description;
  document.querySelector('#project-focus').textContent = project.focus;
  document.querySelector('#project-outcome').textContent = project.approach;
  const caseLink = document.querySelector('#project-case-link');
  const footnote = document.querySelector('#project-footnote');
  caseLink.hidden = !project.caseStudy;
  footnote.hidden = Boolean(project.caseStudy);
  visual.className = `project-visual ${project.visual}`;
  visual.innerHTML = `<div class="visual-label">${project.label}<span>${String(index + 1).padStart(2, '0')} — 04</span></div><div class="mini-product"><div class="mini-brand">${project.brand}</div><div class="mini-heading">${project.headline}</div><div class="mini-copy">${project.copy}</div><div class="mini-bars"><i></i><i></i><i></i></div><div class="mini-button">${project.cta} ↗</div></div>`;
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => chooseProject(index));
  tab.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    chooseProject(next);
    tabs[next].focus();
  });
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('is-open', !expanded);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
chooseProject(0);
