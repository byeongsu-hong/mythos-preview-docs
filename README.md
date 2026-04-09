# Claude Mythos Preview System Card

Bilingual Vocs site for the Claude Mythos Preview System Card.

The repository contains:

- the canonical English edition under `docs/pages/en`
- a Korean translation under `docs/pages/ko`
- extracted figure images under `public/figures`
- the source PDF served at `public/source/claude-mythos-preview-system-card.pdf`

## Stack

- Node.js
- pnpm
- Vocs
- React

## Local Development

```bash
pnpm install
pnpm dev
```

The local site will be available through Vocs' dev server.

## Production Build

```bash
pnpm build
pnpm preview
```

## Repository Layout

- `docs/pages`: MDX source for the web edition
- `docs/sidebar.ts`: sidebar definition used by Vocs
- `public/figures`: figure snapshots referenced from MDX pages
- `public/source`: downloadable source PDF
- `docs/layout.tsx`: top-nav customization for the docs shell
- `vocs.config.ts`: Vocs site configuration

## Editing Notes

- English and Korean pages are maintained as committed MDX files.
- Figure references point to static assets in `public/figures`.
- The source PDF is checked in under `public/source` so the site can link to it directly.

## Open Source Notes

- `docs/dist`, `node_modules`, virtual environments, and local helper files are intentionally excluded from version control.
- Before publishing publicly, choose and add a license file explicitly.
