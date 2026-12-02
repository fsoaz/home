import { projects, type Copy, type Language } from './content';
import { projectDiagram, systemDiagram } from './diagrams';

export function header(c: Copy, language: Language): string {
  return `<a class="skip" href="#main">${c.skip}</a><header id="top"><div class="container bar">
    <a class="brand" href="#top" aria-label="F/S Francisco Soares — ${c.home}"><span class="mark">F/S</span> Francisco Soares</a>
    <nav aria-label="${c.nav}">${(['work','expertise','about','contact'] as const).map(id => `<a href="#${id}">${c[id]}</a>`).join('')}</nav>
    <button id="language" aria-label="${language === 'en' ? 'EN / PT — Switch to Portuguese' : 'PT / EN — Mudar para inglês'}"><b>${language === 'en' ? 'EN' : 'PT'}</b> / ${language === 'en' ? 'PT' : 'EN'}</button>
  </div></header>`;
}

export function hero(c: Copy): string {
  return `<section class="hero container"><div class="intro">
    <h1>${c.headline} <em>${c.accent}</em></h1><p>${c.intro}</p><p class="stack">Python · FastAPI · TypeScript · PostgreSQL</p>
    <div class="actions"><a class="primary" href="#work">${c.explore} ↗</a><a href="#contact">${c.contact} ↗</a></div></div>
    <figure class="drawing"><figcaption>Fig. 01 — ${c.figure} <span>ISO / 30°</span></figcaption>${systemDiagram(c)}
    <div class="legend">${c.figureFooter} <span>01—03</span></div></figure></section>
    <div class="status"><div class="container"><span>${c.location} · ${c.available}</span></div></div>`;
}

export function work(c: Copy, language: Language, expanded: Set<string>): string {
  const locale = language === 'en' ? 0 : 1;
  function group(featured: boolean) {
    return projects.filter(p => p.featured === featured).map((p, i) => {
      const diagram = `<div class="diagram">${projectDiagram(p.flow[locale])}</div>`;
      const notes = ['Case study', 'Estudo de caso'][locale];
      const labels = locale === 0 ? ['Problem','Constraints','Engineering','Validation','Outcome'] : ['Problema','Restrições','Engenharia','Validação','Resultado'];
      const sections = [p.problem, p.constraint, p.detail, p.validation, p.outcome];
      const evidence = p.url ? `<a class="repo" href="${p.url}/blob/main/docs/execution/test_evidence.md">${['Validation evidence','Evidências de validação'][locale]} ↗</a>` : '';
      return `<article id="project-${p.id}">${featured ? diagram : ''}<div class="card">
        <span class="caption">${featured ? '0' + (i + 1) + ' / ' : ''}${p.type[locale]}</span><h3>${p.name}</h3><p>${p.desc[locale]}</p>
        ${featured ? `<p><strong>${labels[3]}</strong> · ${p.validation[locale]}</p>` : ''}<div class="stack">${p.stack}</div><details data-project="${p.id}" ${expanded.has(p.id) ? 'open' : ''}><summary>${notes}</summary>
        <dl>${sections.map((section, index) => `<dt>${labels[index]}</dt><dd>${section[locale]}</dd>`).join('')}</dl>${evidence}${featured ? '' : diagram}</details>
        ${p.url ? `<a class="repo" href="${p.url}" aria-label="${c.repo} — ${p.name}">${c.repo} ↗</a>` : ''}
        ${p.demo ? `<a class="repo" href="${p.demo}">${['Interactive demo','Demonstração interativa'][locale]} ↗</a>` : ''}</div></article>`;
    }).join('');
  }
  return `<section id="work" class="section"><p class="label">01 / ${c.portfolio}</p><h2>${c.selected}</h2>
    <div class="projects">${group(true)}</div><h2 class="additional-title">${['Additional engineering projects','Projetos complementares'][locale]}</h2>
    <div class="projects additional">${group(false)}</div></section>`;
}

export function profile(c: Copy): string {
  const groups = [['Backend','Python · FastAPI · TypeScript'],[c.data,`PostgreSQL · Redis · ${c.security}`],[c.ai,'RAG · LLMs'],[c.delivery,'Docker · CI/CD · Pytest']];
  return `<section id="expertise" class="section split"><div><p class="label">02 / ${c.capabilities}</p><h2>${c.systems}</h2><p>${c.focus}</p></div>
    <dl>${groups.map(([group,items]) => `<div><dt>${group}</dt><dd>${items}</dd></div>`).join('')}</dl></section>
    <section id="about" class="section split"><div><p class="label">03 / ${c.profile}</p><h2>${c.engineer}</h2><p>${c.bio}</p></div>
    <div class="timeline"><small>${c.current}</small><h3>${c.now}</h3><p>${c.independent}</p>
    <small>2024 — 2026</small><h3>${c.past}</h3><p>Telefônica Brasil · Vivo</p><small>${c.education}</small>
    <h3>${c.edu}</h3><p>PUC-PR · ${c.expected}</p><h3>${c.degree}</h3><p>UNOPAR · 2023–2025</p></div></section>`;
}

export function email(c: Copy, revealed: boolean): string {
  const address = ['francisco','micael'].join('') + '@' + ['hotmail','com'].join('.');
  return revealed ? `<a href="mailto:${address}">${address}</a>` : `<button id="reveal-email">${c.email}</button>`;
}

export function contact(c: Copy, revealed: boolean): string {
  return `<section id="contact" class="section"><p class="label">04 / ${c.contact}</p><h2>${c.end}</h2>
    <div class="actions"><span id="email-contact">${email(c,revealed)}</span><a href="https://github.com/fsoaz">GitHub ↗</a>
    <a href="https://www.linkedin.com/in/francisco-soares-b89299427/">LinkedIn ↗</a></div></section>`;
}

export function page(c: Copy, language: Language, expanded: Set<string>, emailRevealed: boolean): string {
  return header(c, language) + '<main id="main" tabindex="-1">' + hero(c) + work(c, language, expanded) +
    profile(c) + contact(c, emailRevealed) + `</main><footer class="container"><span>© ${new Date().getFullYear()} Francisco Soares</span><a href="#top">${c.top} ↑</a></footer>`;
}
