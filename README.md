# Personal site

A minimal editorial personal site with articles, projects, and an about page, built with React, Vite, TypeScript, Hono, and Cloudflare Workers.

## Make it yours

All personal content — name, bio, links, articles, and projects — lives in [`src/react-app/data/content.ts`](src/react-app/data/content.ts). Update the example text and replace the placeholder profile links with your own, then edit the page title and description in [`index.html`](index.html).

Articles are added as entries in the `articles` array; each one has a `slug`, metadata, and a `body` made of `paragraph`, `heading`, `quote`, and `list` blocks. Projects are entries in the `projects` array; add an `href` to show a "Visit" link.

Styling and theme colors are in [`src/react-app/index.css`](src/react-app/index.css) (design tokens) and [`src/react-app/App.css`](src/react-app/App.css) (layout). The light/dark theme toggle is remembered in `localStorage`.

Navigation uses hash routes (`#/`, `#/articles`, `#/articles/:slug`, `#/projects`, `#/about`), so it works without extra server routing rules.

## Development

```bash
npm install
npm run dev
```

Available at http://localhost:5173.

## Build and deploy

```bash
npm run build
npm run deploy
```

Other checks: `npm run lint` and `npm run check`.
