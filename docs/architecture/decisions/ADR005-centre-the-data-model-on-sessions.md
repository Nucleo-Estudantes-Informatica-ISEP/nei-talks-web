# ADR005: Centre the data model on sessions

Status: Accepted
Date: 2026-12-17

## Context

The 2026 content was one file, `data/conference.json`. In 2026 the speaker data and the schedule could disagree about the same talk.

## Decision

We will keep one validated file for each domain: `edition`, `speakers`, `schedule` and `resources`. The schedule is days that hold sessions.

A session owns its time, room and day. Speakers hold no talk data and are referenced by `speakerIds`. Resources are listed by `sessionId`. The number of days is not fixed.

A Zod schema validates every file. A reference to a speaker or session that does not exist, an overlap of two sessions in one room (unless marked parallel), and a missing PT or EN field fail the build.

## Consequences

Each fact lives in one place, so the files cannot disagree.

Content editors change the session to move a talk, and the speaker pages and the schedule follow.

Every new kind of content needs a schema and tests.
