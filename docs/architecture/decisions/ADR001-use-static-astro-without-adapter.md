# ADR001: Use static Astro without an adapter

Status: Accepted
Date: 2026-12-17

## Context

The 2026 site was a Next.js application. The site only shows content that changes once a year. It has no accounts, no forms and no database. Registration is on Eventbrite. NEI's server is short on memory, so a running Node.js process is a cost without a benefit.

`template-sei-website` already uses Astro for a similar conference site.

## Decision

We will build the site with Astro in static output mode and no server adapter. The build produces plain files in `dist/`, and nginx serves them in a container.

## Consequences

The running container is only nginx, which uses little memory. There is no server-side code to secure or scale.

Anything that needs a server, such as the language redirect, must be done in the nginx configuration or by an external service. A feature that needs server code needs a new decision.

We do not carry over the Next.js, React or framer-motion code from the 2026 site.
