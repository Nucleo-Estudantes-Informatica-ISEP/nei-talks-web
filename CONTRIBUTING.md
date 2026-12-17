# Contributing

This repository follows the organisation's [contributing guide](https://github.com/Nucleo-Estudantes-Informatica-ISEP/.github/blob/master/CONTRIBUTING.md) for commits, branches, pull requests, issues and reviews.
This file only records what is specific to this repository.

## Branch workflow

This repository uses the **dev/main** model.

- Branch from an up-to-date `dev`.
- Open the pull request into `dev`.
- Do not push directly to `dev` or `main`.
- A reviewed `dev` → `main` promotion pull request **deploys the site**. It does not create a release. Editions are released with a `<year>-edition` tag (see [ADR002](docs/architecture/decisions/ADR002-keep-editions-as-tags-and-releases.md)), and a pull request needs no release label.

## Closing issues

- Link the issue in the pull request with `Closes #N`, or `Refs #N` if the pull request only partly resolves it.
- An issue is done when its pull request merges into `dev`.
- GitHub closes issues automatically only when a change reaches the default branch (`main`). Until that is automated, close the issue by hand when the pull request merges into `dev`.

## Before you open a pull request

Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` and `pnpm build`. The `Check` job in CI runs the same commands on every pull request into `dev` and `main`.

## Decisions

Add a decision record in `docs/architecture/decisions/` when a pull request settles a meaningful architecture or product decision.
