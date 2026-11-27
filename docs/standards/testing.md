# Testing

Run `npm run build` and `npm run smoke:dist` after source, dependency or asset changes. Install Chromium with `npx playwright install chromium`, then run `npm run test:browser`. The browser suite serves dist under /home/, exercises direct fragment loads, scans both languages with axe, and tests state preservation and keyboard controls. It also samples three cold loads using a fresh browser context each time. Set PORTFOLIO_EVIDENCE to a directory to save desktop and mobile screenshots. Set PORTFOLIO_DIST to test a saved distribution and pass --baseline to the browser script to collect only measurements and screenshots.

## GitHub Pages

After deployment, request the production page, its local assets, and the former résumé URL. Check that direct fragment loads display their matching sections. Record the deployment and results separately from local test evidence.
