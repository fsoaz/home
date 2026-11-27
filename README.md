# Home — The Engineer

Francisco Soares’s bilingual backend and applied AI engineering portfolio. The static Vite and TypeScript site uses locally hosted Space Grotesk and IBM Plex Mono, an exploded system illustration, and three project exhibits with expandable engineering notes.

The portfolio is live on [GitHub Pages](https://fsoaz.github.io/home/). Visitors can switch between English and Brazilian Portuguese while keeping project notes open and their place on the page. Both versions show Francisco’s location at country level.

## Development

Use Node.js 22.12 or later. Run `npm ci` followed by `npm run dev` to open the development site. Use the following commands for production verification.

```sh
npm run build
npm run smoke:dist
npx playwright install chromium
npm run test:browser
```

Edit the bilingual content and project records in `src/content.ts`, section markup in `src/views.ts`, and technical illustrations in `src/diagrams.ts`. CSS custom properties define typography, spacing, surfaces, controls and motion. Font licenses ship in `public/licenses/`.

The [GitHub Pages workflow](.github/workflows/deploy-pages.yml) publishes the static build on updates to main. See the [testing procedure](docs/standards/testing.md) and [recorded results](docs/execution/test_evidence.md).
