# ADR003: Keep registration on Eventbrite

Status: Accepted
Date: 2026-12-17

## Context

Attendees register for NEI Talks on Eventbrite. `template-sei-website` has an internal registration page, because that conference uses its own form.

## Decision

We will keep registration on Eventbrite. The site links to the Eventbrite event and has no registration page or form of its own. The registration link is a content field, and it may be empty.

We will not automate Eventbrite through its API. We will generate the Eventbrite text from the site's content files.

## Consequences

The site stores no personal data about attendees.

The registration link is empty before the Eventbrite event exists and after the edition ends, so pages must work without it.

The Eventbrite page and the site can disagree. The generated text reduces this, and someone still pastes it into Eventbrite.
