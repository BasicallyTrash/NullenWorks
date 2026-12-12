const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const projects = document.querySelectorAll('.collection article');
const resultCount = document.querySelector('#result-count');

function showProjects(selected) {
  const filter = selected.dataset.filter;
  let count = 0;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const project of projects) {
    project.hidden = filter !== 'all' && project.dataset.category !== filter;
    if (!project.hidden) count++;
  }
  resultCount.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
}

for (const button of buttons) {
  button.addEventListener('click', () => showProjects(button));
}
filters.hidden = false;
