# Aviate Enterprises, Inc.

Next.js website for Aviate Enterprises, Inc., with responsive Tailwind layouts, saved light/dark/system themes, a takeoff splash on full reloads, partner logos, and embedded Stormbags demonstrations.

## Local development

Use Node.js 24 and install dependencies with `npm ci`. Start the app with `npm run dev`, then open <http://localhost:3000>.

`npm run lint` checks ESLint with zero warnings and Prettier formatting. `npm run lint:fix` applies fixes and formatting. `npm run typecheck` checks TypeScript. `npm run build` creates the normal Next.js production build.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/pages.yml` checks and publishes the website whenever `main` is updated. It can also be started manually from the repository’s Actions tab. Repository Settings → Pages must use **GitHub Actions** as its publishing source.

The project site is <https://aviateinc.github.io/aviateinc/>. `npm run build:pages` generates its static files in `out/`, with the `/aviateinc` base path, directory-style routes, static images, and `.nojekyll`. Generated output is ignored by Git. The workflow deploys that output as a Pages artifact.

For a different repository name, set `PAGES_BASE_PATH` before building; the workflow derives this value from the repository automatically. A domain served at its root requires `PAGES_BASE_PATH` to be an empty string and separate domain configuration.

Themes, the splash screen, and videos work in the browser. Quote requests prepare an email draft for the visitor to send through their email app; there is no server-side form submission service in the Pages export. The quote page also links to Aviate’s existing live form.
