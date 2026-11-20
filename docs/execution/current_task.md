# Current task

Remove the résumé download and feature public projects in the portfolio.

The local build features Enterprise RAG, Support Copilot, and Entrelinhas in English and Portuguese. Each card links to its public repository and expands to show engineering notes. The build omits the résumé button and PDF. About still includes the bio, skills, and career timeline.

The production build, distribution smoke check, and local Chromium checks passed. See [test evidence](test_evidence.md#public-project-highlights-and-résumé-removal).

GitHub Pages still served the PDF when checked on November 20, 2026. After the updated build deploys, verify the highlights on the live site and confirm the old PDF URL returns HTTP 404. See the [hosting checks](../standards/testing.md#github-pages).
