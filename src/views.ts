import { copy, projects, skills, type Language } from './content';

type Copy = typeof copy.en;

export function renderHeader(c: Copy, language: Language): string {
  const en = language === 'en';
  return `<a class="skip" href="#work">${c.work}</a><header><a class="brand" href="#" aria-label="Francisco Soares — home"><span class="brand-mark">f.</span><span class="brand-name">Francisco Soares</span></a><span class="brand-edition">Event Horizon</span><nav aria-label="${en ? 'Main navigation' : 'Navegação principal'}"><a href="#work">${en ? 'Work' : 'Projetos'}</a><a href="#expertise">${en ? 'Expertise' : 'Competências'}</a><a href="#about">${en ? 'About' : 'Sobre'}</a><a href="#contact">${en ? 'Contact' : 'Contato'}</a></nav><button id="language" aria-label="${en ? 'Mudar para português' : 'Switch to English'}"><span class="${en ? 'active' : ''}">EN</span><span class="language-divider">/</span><span class="${en ? '' : 'active'}">PT</span></button></header>`;
}

export function renderHero(c: Copy): string {
  return `<section class="hero" aria-labelledby="hero-title"><div class="orbital-scale" aria-hidden="true"><i></i></div><div class="hero-content"><p class="availability"><span class="dot" aria-hidden="true"></span>${c.available}</p><h1 id="hero-title">${c.headline}</h1><p class="intro">${c.intro}</p><a class="button" href="#work">${c.view} <span aria-hidden="true">↗</span></a></div><div class="hero-bottom"><span>01 / ${c === copy.en ? 'INTRODUCTION' : 'INTRODUÇÃO'}</span><span class="section-rule"></span><button id="motion-toggle" type="button" hidden aria-pressed="false" data-pause-label="${c === copy.en ? 'Pause motion' : 'Pausar animação'}" data-play-label="${c === copy.en ? 'Resume motion' : 'Retomar animação'}"></button><a href="#work">${c.scroll} <span aria-hidden="true">↓</span></a></div></section>`;
}

function renderProject(project: typeof projects[number], number: number, localeIndex: number, c: Copy): string {
  return `
    <article class="project">
      <details>
        <summary>
          <span class="project-meta">
            <span class="project-index" aria-hidden="true">${String(number).padStart(2, '0')}</span>
            <span>${project.type[localeIndex]}</span>
          </span>
          <span class="project-title">${project.name}<span class="project-arrow" aria-hidden="true">⌄</span></span>
          <span class="stack">${project.stack}</span>
          <span class="sr-only"> — ${c.detail}</span>
        </summary>
        <div class="project-body">
          <p>${project.desc[localeIndex]}</p>
          <p>${project.detail[localeIndex]}</p>
        </div>
      </details>
      <a class="project-link" href="${project.url}">${c.projectLink}<span class="sr-only"> — ${project.name}</span> <span aria-hidden="true">↗</span></a>
    </article>`;
}

export function renderWork(c: Copy, language: Language): string {
  const localeIndex = language === 'en' ? 0 : 1;
  return `
    <section id="work" class="work-section" aria-labelledby="work-title">
      <div class="work-heading">
        <p class="eyebrow">${c.work}</p>
        <h2 id="work-title">${c.projects}</h2>
      </div>
      <div class="projects">${projects.map((project, index) => renderProject(project, index + 1, localeIndex, c)).join('')}</div>
    </section>`;
}

export function renderAbout(c: Copy, language: Language): string {
  return `<section id="about" class="section about"><div><p class="eyebrow">02 / ${c.about}</p><h2>${c.bio}</h2><p>${c.bioText}</p><div id="expertise" class="expertise"><h3>${language === 'en' ? 'Technical expertise' : 'Competências técnicas'}</h3><div class="skills">${skills.map(skill => `<span>${skill}</span>`).join('')}</div></div></div><div class="timeline"><article><small>2026 — ${language === 'en' ? 'PRESENT' : 'ATUAL'}</small><h3>${c.now}</h3><p>Condoasa · ${language === 'en' ? 'Independent projects' : 'Projetos próprios'}</p></article><article><small>2024 — 2026</small><h3>${c.past}</h3><p>Telefônica Brasil · Vivo</p></article><article><small>${c.education}</small><p>${c.edu}</p></article></div></section>`;
}

export function renderContact(c: Copy, language: Language): string {
  return `<section id="contact" class="section contact"><p class="eyebrow">03 / ${c.contact}</p><h2>${c.end}</h2><p>${c.endText}</p><div id="email-contact" aria-live="polite"><button class="email" id="reveal-email" type="button">${language === 'en' ? 'Show email' : 'Mostrar e-mail'} ↗</button></div><div class="social"><a href="https://github.com/fsoaz">GitHub ↗</a><a href="https://www.linkedin.com/in/francisco-soares-b89299427/">LinkedIn ↗</a></div></section>`;
}

export function renderFooter(c: Copy): string {
  return `<footer><span>© ${new Date().getFullYear()} Francisco Soares</span><span>${c.footer}</span><a href="#">↑ TOP</a></footer>`;
}
