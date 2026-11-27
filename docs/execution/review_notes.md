# Release review

The static portfolio ships locally hosted fonts and inline system diagrams. The GitHub Pages workflow runs the TypeScript/Vite build and distribution smoke check. The repository also includes a Chromium suite covering direct fragment navigation, responsive layouts, accessibility scans and language switching.

The redesign deployment was verified live in English and Portuguese. All four public fragments resolved, both font assets loaded, and the former résumé URL returned HTTP 404. [Deployment run](https://github.com/fsoaz/home/actions/runs/45923691984) · [Test evidence](test_evidence.md)

## Coverage limits

Browser evidence covers Chromium. Safari, Firefox, physical-device testing and screen-reader use remain open. The performance comparison used local cold loads. The revealed contact address is public client data.
