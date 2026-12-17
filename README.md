# NEI Talks website

Website of NEI Talks, the conference organised by the Núcleo de Estudantes de Informática do ISEP (NEI). It is a static [Astro](https://astro.build) site. PT is at the root and EN is under `/en/`. Registration stays on Eventbrite.

## Requirements

- [Node.js](https://nodejs.org), the version in [`.nvmrc`](.nvmrc). With `nvm`, run `nvm install`.
- [pnpm](https://pnpm.io), the version in `packageManager` in [`package.json`](package.json).

## Install

```sh
pnpm install
pnpm dev
```

Open <http://localhost:4321/> for PT and <http://localhost:4321/en/> for EN.

## Commands

| Command              | What it does                                                     |
| -------------------- | ---------------------------------------------------------------- |
| `pnpm dev`           | Start the development server.                                    |
| `pnpm build`         | Build the static site to `dist/`.                                |
| `pnpm preview`       | Serve `dist/` locally.                                           |
| `pnpm lint`          | Run ESLint.                                                      |
| `pnpm format`        | Format the files with Prettier. `pnpm format:check` only checks. |
| `pnpm validate:data` | Validate the content files against their schemas.                |
| `pnpm typecheck`     | Run `validate:data`, then `astro check`.                         |
| `pnpm test`          | Run the tests.                                                   |

CI runs `lint`, `format:check`, `typecheck`, `test` and `build` on every pull request into `dev` and `main`.

## Project layout

- `src/pages/`: the routes. PT at the root and EN under `/en/`.
- `src/views/` and `src/components/`: the page content and its parts.
- `src/data/`: the content (`conference.json`) and its Zod schema.
- `src/i18n/`: the PT and EN UI text and the translation helpers.
- `src/assets/`: speaker photos and the logo. `public/`: files with a fixed URL.
- `src/styles/`: design tokens and global styles.

## Documentation

- [CONTRIBUTING](CONTRIBUTING.md): the `dev`/`main` workflow and how issues close.
- [Content guide](docs/content-guide.md): how to update the content.
- [Deployment](docs/deployment.md): how the site is built and deployed.
- [Decision records](docs/architecture/decisions): why the site is built this way.
- [AGENTS.md](AGENTS.md): rules for AI coding agents.

## License

[GNU AGPL-3.0](LICENSE)
