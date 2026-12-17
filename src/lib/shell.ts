import { search, type SearchItem } from './search';

const mode = document.querySelector<HTMLButtonElement>('.mode')!;
const root = document.documentElement;
mode.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
mode.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  mode.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  try {
    localStorage.setItem('fsi:theme', root.dataset.theme);
  } catch (error) {
    console.warn('Theme changes only apply to this page; browser storage is unavailable.', error);
  }
});

const menu = document.querySelector<HTMLButtonElement>('.mobile-menu')!;
const nav = document.querySelector<HTMLElement>('#sections')!;
function setMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
}
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('expanded');
  setMenu(open);
  if (open) nav.querySelector('a')?.focus();
});
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) setMenu(false);
});
document.addEventListener('focusin', (e) => {
  if (!nav.contains(e.target as Node) && e.target !== menu) setMenu(false);
});

const sectionLinks = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[data-nav]'))
  .filter((link) => link.hash && document.getElementById(link.hash.slice(1)));
if (sectionLinks.length) {
  function activeSection() {
    const current = sectionLinks.filter((link) =>
      document.getElementById(link.hash.slice(1))!.getBoundingClientRect().top < 160
    ).at(-1) ?? sectionLinks[0];
    for (const link of sectionLinks) {
      if (current === link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', activeSection, { passive: true });
  activeSection();
}

const dialog = document.querySelector<HTMLDialogElement>('#search-dialog')!;
let entries: SearchItem[] | undefined;
const query = dialog.querySelector<HTMLInputElement>('input')!;
const results = dialog.querySelector<HTMLElement>('.search-results')!;
const count = dialog.querySelector<HTMLElement>('.search-count')!;

function render() {
  if (!entries) return;
  const matches = search(entries, query.value);
  count.textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`
    : 'No matches. Try the type of work, like “claims” or “trade”.';
  results.replaceChildren(...matches.map((item) => {
    const a = document.createElement('a');
    a.href = item.href;
    const label = document.createElement('strong');
    label.textContent = item.title;
    const context = document.createElement('span');
    context.textContent = `${item.kind} · ${item.context}`;
    a.append(label, context);
    return a;
  }));
  results.scrollTop = 0;
}

async function openSearch() {
  setMenu(false);
  query.value = '';
  dialog.showModal();
  query.focus();
  if (!entries) {
    count.textContent = 'Loading the search index…';
    try {
      const response = await fetch(dialog.dataset.index!);
      if (!response.ok) throw new Error(`Search index returned ${response.status}`);
      entries = await response.json();
    } catch (error) {
      console.error('Could not load the field guide search index.', error);
      count.textContent = 'Search is unavailable. Close and reopen to retry, or browse cases and workshops.';
      return;
    }
  }
  render();
}

document.querySelector('.search-open')!.addEventListener('click', openSearch);
dialog.querySelector('.icon-button')!.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
query.addEventListener('input', render);
dialog.querySelectorAll<HTMLButtonElement>('[data-suggest]').forEach((button) => {
  button.addEventListener('click', () => {
    query.value = button.dataset.suggest!;
    render();
    query.focus();
  });
});
dialog.addEventListener('keydown', (e) => {
  const links = Array.from(results.querySelectorAll('a'));
  if (e.key === 'Enter' && e.target === query) links[0]?.click();
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const position = links.findIndex((link) => link === document.activeElement);
    const next = position + (e.key === 'ArrowDown' ? 1 : -1);
    if (next < 0) query.focus();
    else links[next]?.focus();
  }
});
document.addEventListener('keydown', (e) => {
  if (dialog.open) return;
  if (e.key === 'Escape' && nav.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
  if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault();
    openSearch();
  }
});
