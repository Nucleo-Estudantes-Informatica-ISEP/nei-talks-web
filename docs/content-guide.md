# Content guide

This guide shows how to update the content of the NEI Talks site: who does it, where the material comes from, and how to check the result.

For the contribution workflow, see [CONTRIBUTING](../CONTRIBUTING.md). For how to run the site, see the [README](../README.md).

## Who updates the content

Informática updates the content.

## Where the material comes from

| Material          | Source                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------- |
| Speaker photos    | The speaker's LinkedIn profile.                                                          |
| Slides            | The shared Drive folder.                                                                 |
| Recordings        | The shared Drive folder.                                                                 |
| Registration link | The Eventbrite event. Leave it empty before the event exists and after the edition ends. |

Never commit personal data that the site does not show.

## What the content files hold

There is one validated file for each domain. Each file has a Zod schema, and `pnpm validate:data` checks it against that schema.

| Domain      | What it holds                                                            |
| ----------- | ------------------------------------------------------------------------ |
| `edition`   | The edition itself, and its links, including the registration link.      |
| `speakers`  | The speakers. No talk data.                                              |
| `schedule`  | The days. Each day holds its sessions, with time, room and `speakerIds`. |
| `resources` | The resources of each session, by `sessionId`.                           |

The rules that the schemas enforce:

- A session owns its time, room and day. To move a talk, change the session. Speakers hold no talk data.
- Every `speakerIds` and `sessionId` must name an existing speaker or session.
- Two sessions in the same room must not overlap, unless you mark them as parallel.
- A date or time carries an explicit offset (Europe/Lisbon) and falls inside the edition.
- Every text field has both a PT and an EN value.
- The number of days is not fixed.
- The registration link may be empty.

The content files are defined in issue [#13](https://github.com/Nucleo-Estudantes-Informatica-ISEP/nei-talks-web/issues/13). When it is merged, add the path of each file to the table above.

## Update the content

1. Branch from an up-to-date `dev`, for example `feat/update-schedule`.
2. Edit the content file. Write both PT and EN. Do not put text for the page in a page file. UI text such as button labels is in `src/i18n/pt.json` and `src/i18n/en.json`, with the same keys in both.
3. Put a speaker photo in `src/assets/speakers/`, named like the speaker.
4. Run `pnpm validate:data`. A wrong edit fails with the path of the field.
5. Run `pnpm dev` and open the changed page in both languages: `/` for PT and `/en/` for EN.
6. Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
7. Open a pull request into `dev`.

## Update the Eventbrite page

Registration stays on Eventbrite, so the site and Eventbrite can disagree. After you change the schedule or the speakers, update the Eventbrite page too. A script that generates the Eventbrite text from the content files is planned in issue [#25](https://github.com/Nucleo-Estudantes-Informatica-ISEP/nei-talks-web/issues/25).

## Publish

A reviewed pull request from `dev` into `main` deploys the site. See [Deployment](deployment.md).
