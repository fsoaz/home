# Review notes

## Verified behavior

The current production build omits the résumé button and PDF. Chromium verified keyboard access to the three featured cards and their GitHub links in both languages at desktop and mobile widths. All three repository URLs returned HTTP 200 without authentication. See [test evidence](test_evidence.md#public-project-highlights-and-résumé-removal).

Earlier Chromium checks covered email reveal, changing and frozen animation frames, initial and live reduced motion, offscreen scheduling, and WebGL fallback and recovery. Language switching leaves one scene canvas and translates the animation control. See [animation test evidence](test_evidence.md#black-hole-enhancement--chromium-checks-passed).

The scene is dynamically loaded. Rendering targets 30fps with capped drawing resolution and runs only while visible, active, motion-enabled, and unpaused. The static image remains available when animation cannot run. These implementation limits do not establish measured loading, battery, or sustained-frame-rate results on users' devices.

## Remaining limitations

- Broader browser/device coverage, full keyboard/assistive technology acceptance, text zoom, short-height layouts, hidden-tab behavior, and constrained-device performance remain unverified.
- The browser checks were temporary local scripts; there is no committed automated browser suite.
- Manual animation pause, expanded projects, and revealed email reset when language changes rebuild the page. Only language preference is saved in local storage.
- Google Fonts requires third-party requests; system fonts provide a fallback. Font delivery has not been changed based on profiling.
- The email address remains extractable from client code.

## Deployment evidence

The earlier GitHub Pages deployment served compiled assets. The live résumé URL still returned HTTP 200 with `application/pdf` on November 20, 2026. Verification of the updated highlights and the former PDF URL is pending deployment of the updated build. See [hosting checks](../standards/testing.md#github-pages).
