const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const collection = document.querySelector('.collection');
const projects = collection.querySelectorAll('article');
const resultCount = document.querySelector('#result-count');

function showProjects(selected) {
  const filter = selected.dataset.filter;
  let count = 0;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const project of projects) {
    const categories = project.dataset.category.split(' ');
    project.hidden = filter !== 'all' && !categories.includes(filter);
    if (!project.hidden) count++;
  }
  collection.dataset.count = count;
  resultCount.textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
}

for (const button of buttons) {
  button.addEventListener('click', () => showProjects(button));
}
filters.hidden = false;
