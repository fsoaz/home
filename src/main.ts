import './style.css';
import { copy, type Language } from './content';
import { header, hero, work, profile, contact, email } from './views';

function readLanguage(): Language {
  try { return localStorage.getItem('language') === 'pt' ? 'pt' : 'en'; }
  catch { return 'en'; }
}

let language = readLanguage();
let emailRevealed = false;
const app = document.querySelector<HTMLDivElement>('#app')!;

function render(expanded = new Set<string>()): void {
  const c = copy[language];
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.title = `Francisco Soares — ${c.title}`;
  document.querySelector('meta[name="description"]')!.setAttribute('content', c.intro);
  app.innerHTML = header(c, language) + '<main id="main" tabindex="-1">' + hero(c) + work(c, language, expanded) +
    profile(c) + contact(c, emailRevealed) + `</main><footer class="container"><span>© ${new Date().getFullYear()} Francisco Soares</span><a href="#top">${c.top} ↑</a></footer>`;

  document.querySelector('#language')!.addEventListener('click', () => {
    const expanded = new Set(Array.from(app.querySelectorAll<HTMLDetailsElement>('details[open]'), d => d.dataset.project!));
    const readingPoint = Array.from(app.querySelectorAll<HTMLElement>('section[id], article[id]'))
      .filter(el => el.getBoundingClientRect().top <= 1 && el.getBoundingClientRect().bottom > 0).at(-1);
    const offset = readingPoint?.getBoundingClientRect().top;
    language = language === 'en' ? 'pt' : 'en';
    try { localStorage.setItem('language', language); } catch { /* Session-only preference. */ }
    render(expanded);
    if (readingPoint && offset !== undefined) {
      window.scrollBy(0, document.getElementById(readingPoint.id)!.getBoundingClientRect().top - offset);
    }
    document.querySelector<HTMLButtonElement>('#language')!.focus({ preventScroll: true });
  });
  document.querySelector('#reveal-email')?.addEventListener('click', () => {
    emailRevealed = true;
    const host = document.getElementById('email-contact')!;
    host.innerHTML = email(c, true);
    host.querySelector('a')!.focus();
  });
}
render();

// The target is created by the initial client render, after HTML parsing.
const initialTarget = document.getElementById(location.hash.slice(1));
if (initialTarget) initialTarget.scrollIntoView();
