# ADR006: Keep past editions as Releases and do not serve them online

Status: Accepted
Date: 2026-12-17

## Context

Each edition produces a final build (see ADR002). Serving old editions online needs routing, redirects and maintenance for pages that few people visit. The 2026 site is already released as the `2026-edition` tag.

## Decision

We will keep each past edition as a GitHub Release with its final build attached, and we will not serve it online. The deployed site always shows the current edition.

## Consequences

The site stays small and has one set of routes.

Old edition URLs stop working. Someone who needs a past edition downloads the build from its Release and serves it locally.

If we later want past editions online, we write a new decision record.
