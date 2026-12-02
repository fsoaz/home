# Architecture

Vite emits relative asset paths for GitHub Pages. TypeScript renders semantic HTML using localized copy, stable project IDs and inline schematic SVGs. All public content and fonts come from the same static deployment.

The entry module reads the guarded language preference. On language change it captures open project IDs and the current reading position, renders the selected language, and restores scroll and focus. Email reveal lasts for the page session. The address is public client data. Native details elements own their open state between renders.

CSS controls the responsive layout, design tokens, focus indicators, and reduced-motion behavior. Browser checks serve the production directory under /home/ to exercise actual asset and fragment navigation.

Project records in `src/content.ts` carry a featured flag, bilingual flow labels and optional repository and demo URLs. The Work view groups records by that flag and renders each diagram from its own record, so reordering a project keeps its diagram and disclosure state associated with its ID.
