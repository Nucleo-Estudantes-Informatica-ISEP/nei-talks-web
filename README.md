# NEI Talks website

Static website for NEI Talks, built with Astro. PT at the root, EN under `/en/`.

## Requirements

- Node.js, the version in `.nvmrc`
- pnpm, the version in `packageManager` in `package.json`

## Commands

- `pnpm install`: install dependencies
- `pnpm dev`: start the development server
- `pnpm build`: build the static site to `dist/`
- `pnpm preview`: serve `dist/` locally
- `pnpm lint`: run ESLint
- `pnpm format`: format with Prettier. `pnpm format:check` only checks.
- `pnpm validate:data`: validate content files against their schemas
- `pnpm typecheck`: run `validate:data` and `astro check`
- `pnpm test`: run the tests
