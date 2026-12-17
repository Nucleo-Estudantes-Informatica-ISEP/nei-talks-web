# ADR002: Keep editions as tags and Releases in one repository

Status: Accepted
Date: 2026-12-17

## Context

A new edition of NEI Talks happens each year. `template-sei-website` uses one repository for each edition. The 2026 edition is already released as the `2026-edition` tag.

## Decision

We will keep one repository for all editions. We will release an edition by pushing a `<year>-edition` tag. The tag builds the site and publishes a GitHub Release with the final `dist/` and its checksum attached.

We will not publish semantic version releases and will not use release labels. A pull request into `main` deploys the current edition. It does not create a release.

To fix a released edition, branch from its tag and push a new tag with a `.1` suffix.

## Consequences

The code and the history stay in one place. Each edition is a fixed, downloadable build.

A merge to `main` and a release are two separate actions. Contributors must not expect a release label or an automatic version.

The edition release workflow is tracked in its own issue.
