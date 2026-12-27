// Remember the visitor's colour choice on all four pages.
const page = document.documentElement;
try {
  if (localStorage.getItem('rsk-theme') === 'dark') page.dataset.theme = 'dark';
} catch { /* The page also works when browser storage is disabled. */ }

document.addEventListener('DOMContentLoaded', () => {
  const theme = document.querySelector('#theme');
  theme.hidden = false;
  theme.setAttribute('aria-pressed', page.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    page.dataset.theme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', page.dataset.theme === 'dark');
    try { localStorage.setItem('rsk-theme', page.dataset.theme); } catch {}
  });

  // On small screens the same navigation opens below the header.
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('nav');
  menu.hidden = false;
  function setMenu(open) {
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.bar')) setMenu(false);
  });

  const copy = document.querySelector('#copy');
  if (copy) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const email = document.querySelector('#address');
      const status = document.querySelector('#status');
      try {
        await navigator.clipboard.writeText(email.textContent);
        status.textContent = 'Email copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        status.textContent = 'Email selected. Choose Copy.';
      }
    });
  }

  const filters = document.querySelector('.filters');
  if (filters) {
    filters.hidden = false;
    const buttons = filters.querySelectorAll('button');
    const projects = document.querySelectorAll('[data-topics]');
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
      const topic = button.dataset.filter;
      projects.forEach(project => {
        project.hidden = topic !== 'all' && !project.dataset.topics.split(' ').includes(topic);
      });
      const count = [...projects].filter(item => !item.hidden).length;
      document.querySelector('#count').textContent = count + (count === 1 ? ' project' : ' projects');
    }));
  }
});
