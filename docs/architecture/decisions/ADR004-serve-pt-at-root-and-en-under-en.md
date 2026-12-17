# ADR004: Serve PT at the root and EN under /en/

Status: Accepted
Date: 2026-12-17

## Context

The site has two languages, PT and EN. PT is the main language. `template-sei-website` puts PT under `/pt/` and redirects the root.

## Decision

We will serve PT at the root and EN under `/en/`. In Astro this is `prefixDefaultLocale: false`. Every page has `hreflang` alternates for both languages, and the language switcher links to the same page in the other language.

The switcher remembers the choice in a `lang` cookie. With `lang=en`, nginx sends `/` to `/en/`. Deep links are never redirected. A `/pt/...` path answers 301 to the same page without the prefix.

## Consequences

The main language has short URLs and needs no redirect page.

The language redirect depends on nginx, because the site is static (see ADR001). It must be tested in a local container.
