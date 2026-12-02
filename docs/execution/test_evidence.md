# Test evidence

## Five-project selection

The build, distribution smoke check and Chromium suite passed against the local production build. The smoke check verified the configured public repository and demo URLs in the bundle. Chromium checked the order of both project groups, the absence of links in the two private project cards, horizontal overflow and automated accessibility in English and Portuguese at 320, 390, 768, 1024 and 1440 px. Keyboard and language-switch checks exercised disclosures from both groups and preserved the reading position.

## Country-only location update

The production build, distribution smoke check, and bilingual Chromium suite passed after the copy update. The generated JavaScript contained the revised English and Portuguese profile text and omitted the former city and time-zone label. Local documentation paths and whitespace checks passed.

## The Engineer — November 26, 2026

Production build, distribution smoke test and Chromium acceptance suite passed under /home/. Automated axe scans returned zero violations for the configured WCAG A/AA tags at 320, 390, 768, 1024 and 1440 CSS pixels in English and Brazilian Portuguese. Tests covered 200% root text at 320px, direct fragment loads, keyboard skip and disclosure controls, revealed email focus, language persistence and reading position. This evidence covers Chromium and automated accessibility checks.

Three fresh-context cold loads per build on Chromium 159.0.8154.6, 1440 × 900, localhost, uncompressed HTTP, no network or CPU throttling. Median browser transfer went from 737,028 to 58,158 bytes, requests from 8 to 5, and median largest contentful paint from 408 to 112 ms. Timings are local samples.

[Original desktop](the-engineer/before/desktop.png) · [Original mobile](the-engineer/before/mobile.png) · [Redesigned desktop](the-engineer/after/desktop.png) · [Redesigned mobile](the-engineer/after/mobile.png)

The redesign was also verified on GitHub Pages after publication. All four fragments loaded, English and Portuguese rendered, both font assets loaded, and the former résumé URL returned HTTP 404. [Deployment run](https://github.com/fsoaz/home/actions/runs/45923691984)

## Public project highlights and résumé removal

- `npm run build` and `npm run smoke:dist` passed. The production output omits the résumé PDF and includes all three project URLs.
- Chromium loaded the production build under `/home/` in English and Portuguese at 1440, 390, and 320px. All three cards opened with Enter and closed with Space, and Tab reached each visible GitHub link. The layouts had no horizontal overflow or runtime errors.
- Desktop navigation reached Work, Expertise, About, and Contact. The target sections rendered at all three widths.
- All three repository URLs returned HTTP 200 without authentication. The former résumé URL returned HTTP 404 on the local production preview. The live GitHub Pages URL still returned HTTP 200 with `application/pdf` on November 20, 2026. The subsequent redesign deployment returned HTTP 404 at that URL.

## Earlier checks

The following results record the implementation, redesign, animation, and documentation tasks.

## Build and source checks — passed

- `npm run build`: strict TypeScript validation and Vite production bundling passed after the redesign and animation changes.
- `npm run smoke:dist`: generated JavaScript/CSS references, résumé/background presence, internal anchors (`work`, `expertise`, `about`, `contact`), and configured GitHub/LinkedIn destination strings passed.
- Build output contains a separate dynamically imported Three.js scene chunk. This confirms code splitting, not measured performance gains on a device.
- `git diff --check` passed after the application changes.
- Source review confirmed guarded language storage, language-button focus restoration, cancellation of stale scene imports, and disposal of graphics resources, observers, and listeners on rerender.

The smoke script checks local file presence and source strings. It does not make HTTP requests to external profiles or exercise browser controls.

## Mockup redesign — Chromium checks passed

One-off local browser checks used a temporary Vite development server:

- A 1672 × 941 desktop screenshot was visually compared with the supplied mockup.
- Portuguese layouts at widths 320, 390, 768, and 1024px had no horizontal overflow. English mobile rendering and the mobile project section were also visually reviewed.
- Native project details opened. “View all projects” revealed Support Copilot.
- Language switching updated document language and persisted across reloads.
- Email reveal produced a visible mailto link.
- No page runtime errors occurred during those interaction checks.

A full-page Chromium capture omitted some offscreen blurred cards. A separate viewport capture confirmed all three cards rendered correctly when scrolled into view. This capture limitation is not a missing-card result.

## Black hole enhancement — Chromium checks passed

- Running-frame screenshot comparisons changed; paused-frame comparisons remained identical.
- Initial and live reduced-motion preferences showed the static backdrop and hid animation controls. Returning to normal motion resumed animation.
- Instrumented WebGL draw calls stopped while the opening was offscreen and resumed on return.
- Language switching left one canvas and translated pause/resume labels.
- Animated desktop rendering was checked at 1672 × 941 and Portuguese mobile rendering at 390 × 844, with no mobile horizontal overflow.
- WebGL context loss revealed the static backdrop and hid the control. Restoration resumed animation.
- A browser launched with WebGL disabled retained the static page without animation controls.
- No shader compilation or page runtime errors occurred in the successful animation checks.

These were temporary browser scripts, not a committed automated suite. Frame changes demonstrate motion; they do not measure sustained frame rate, GPU cost, or battery usage. The document-hidden scheduling path is implemented but was not separately exercised by these tests.

## Historical acceptance backlog for the WebGL version

- Full keyboard flow, skip link, focus visibility, disclosure controls, animation control, and screen reader behavior.
- Short-height layouts, 200% text zoom, and readability beyond the sampled viewport sizes.
- Firefox, Safari, and physical mobile devices.
- Hidden-tab pause/resume, distinct from the completed offscreen test.
- Following the profile links in the contact section.
- Rapid language changes during texture/module loading and detailed graphics-resource profiling beyond the single-canvas check and source review.
- Mobile loading with constrained bandwidth and CPU/GPU resources; font delivery costs and sustained animation performance.
- Browser rendering of the latest build at the deployed Pages path.

Use the procedure in [testing guidance](../standards/testing.md) when repeating checks. Record actual browser, viewport, and outcomes; do not infer coverage from source inspection alone.

## Historical GitHub Pages deployment

Before the mockup redesign, Pages was found serving the uncompiled Vite entry through legacy branch publishing. A GitHub Actions build/deploy workflow, relative asset paths, and base-aware résumé URL were added. Pages was switched to workflow publishing and workflow run `43058218521` was dispatched.

The earlier record reports compiled relative HTML asset paths and HTTP 200 responses with appropriate content types for JavaScript and CSS after redeployment. That verifies asset delivery for that deployment; it does not verify current production content or browser rendering of the later redesign/animation.

The redesign and animation tasks performed local verification and did not deploy. The Pages workflow currently runs `npm run build` and `npm run smoke:dist` before uploading `dist/`.

## Documentation update

Reviewed README and documentation against application source, package scripts, asset files, and the Pages workflow. Validated local Markdown links and ran `git diff --check`. No application changes, application test reruns, or deployments were part of this update.

## Bilingual case studies and static sharing previews

Production build, distribution smoke check and Chromium acceptance suite passed. The suite checked English and Portuguese at widths from 320 to 1440 pixels, including accessibility, reading position and keyboard interactions. With scripting disabled, the English page exposed five native disclosures and public contact links. Static inspection confirmed five complete case studies, Person structured data, sharing tags, the favicon and a 1200 × 630 PNG.

Uncompressed local cold loads increased from 59,720 to 85,790 bytes across five requests. Median LCP across three unthrottled Chromium runs was 144 ms before and 124 ms after. These local measurements do not establish production performance. Production URL checks await publication. PIX Collector staging validation remains pending.
