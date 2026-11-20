# Product

Event Horizon is Francisco Soares’s portfolio for hiring teams seeking backend and applied AI engineering skills. English is the default, with Portuguese available through the language switch. Saved language preferences override the default when local storage is available.

## Experience

The design follows the supplied “Engineering Beyond the Ordinary” mockup, with a dark space backdrop, copper headline, compact navigation, and glass project cards. Text and controls are HTML; the decorative black hole animates a background image through WebGL. A bilingual pause/resume control and static reduced-motion fallback keep the content usable without animation.

Navigation covers work, expertise, about, and contact. Enterprise RAG, Support Copilot, and Entrelinhas each link to their public GitHub repository and open their description and engineering notes using native details/summary. About covers experience, skills, and education. The portfolio build omits the résumé download.

Contact uses email reveal, GitHub, and LinkedIn. Language switching rebuilds the page, restores focus to the language button, and recreates the scene. Project expansion, revealed email, and manual animation pause state reset on that rebuild.

## Content and delivery

The supplied résumé is the source for career content. The public project READMEs are the sources for project descriptions. LinkedIn was not independently fetched during initial implementation.

The application is entirely static, with no contact form, authentication, database, or backend. The GitHub Pages workflow builds and publishes the site. Local checks and deployment status are recorded in [test evidence](../execution/test_evidence.md).
