# Roadmap

## Implemented

- Bilingual portfolio with guarded language persistence, metadata updates, and language-button focus restoration.
- Mockup-based layout: cinematic background, copper headline, branded navigation, and responsive glass project cards.
- Enterprise RAG, Support Copilot, and Entrelinhas highlights with expandable details and direct links to their public GitHub repositories.
- Résumé button and PDF removed from the production build.
- Expertise navigation, career history, skills, education, and email/profile contact controls.
- Lazy-loaded black hole animation with flowing plasma, moving rim highlights, star shimmer, and eased mouse parallax.
- Bilingual pause/resume, reduced-motion fallback, visibility-based scheduling, WebGL context recovery, and scene cleanup on language changes.
- Frame-rate and drawing-resolution limits, a compressed shared backdrop, and separate content/view modules.
- Production asset/link smoke checks and GitHub Pages build/deploy workflow.

## Verified locally

Production build, smoke checks, and source whitespace checks passed after application changes. Chromium checks covered desktop rendering, responsive layouts at 320, 390, 768, and 1024px, bilingual interactions, project expansion, and email reveal. Animation checks covered changing versus frozen frames, initial/live reduced motion, offscreen rendering suspension, language recreation, mobile rendering, and unavailable/lost/restored WebGL.

These results come from one-off checks. See [test evidence](../execution/test_evidence.md) for exact scope and limitations.

## Remaining verification

- Full keyboard flow, skip link, screen reader behavior, and animation-control accessibility.
- Short-height layouts, 200% text zoom, and readability beyond the sampled viewport sizes.
- Firefox, Safari, and physical mobile device coverage.
- Hidden-tab pause/resume; offscreen scheduling has already been tested.
- External profile navigation. The smoke check verifies destination strings in the production bundle.
- Mobile loading, CPU/GPU cost, sustained frame rate, and constrained-network profiling before adjusting font or scene delivery.

## Hosting follow-up

The live GitHub Pages site still served the résumé PDF on November 20, 2026. After the updated build deploys, verify the highlights and confirm the old PDF URL returns HTTP 404. See [hosting checks](../standards/testing.md#github-pages).

## Optional future work

Approved project screenshots; persistent manual pause preference across language switches; a contact backend if one is requested. These are not implemented.
