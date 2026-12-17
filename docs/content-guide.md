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

The content is in one file, `src/data/conference.json`. A Zod schema (`src/data/conference.schema.ts`) checks it. `pnpm validate:data` runs the check, and so does the build, so a wrong edit fails with the path of the field.

| Section      | What it holds                                                                                                                    |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `conference` | The edition: name, edition label, dates, location, countdown date, and the registration and Instagram links.                     |
| `days`       | Each day: its number, date, short date label and theme.                                                                          |
| `speakers`   | Each speaker: name, title, company, day, photo file name, links, biography, and the talk (title, description, type, time, room). |
| `schedule`   | The sessions of each day, with time, title, type, room and the speaker.                                                          |
| `resources`  | The slides, video and links of each speaker's talk.                                                                              |

UI text, such as button labels and page titles, is not in this file. It is in `src/i18n/pt.json` and `src/i18n/en.json`, with the same keys in both.

The schema enforces today:

- Every text has both a PT and an EN value.
- Every speaker named in the schedule or in the resources exists.
- A session time reads `HH:MM - HH:MM`.
- A link is empty or a full URL. The registration link must not be empty.
- A talk type is `keynote`, `workshop` or `talk`.

Issue [#13](https://github.com/Nucleo-Estudantes-Informatica-ISEP/nei-talks-web/issues/13) will split this file into one file per domain (`edition`, `speakers`, `schedule`, `resources`), and make the session the only owner of time, room and day. It will also check that sessions in the same room do not overlap, that dates carry an explicit Europe/Lisbon offset, that the number of days is not fixed, and that the registration link may be empty. Update this guide when it is merged.

## Update the content

1. Branch from an up-to-date `dev`, for example `feat/update-schedule`.
2. Edit `src/data/conference.json`. Write both PT and EN. To add a speaker, add the speaker, then the session in `schedule` and, if there is material, the entry in `resources`, all with the same speaker `id`.
3. To add a speaker photo, put it in `src/assets/speakers/` as a `.jpg`, `.jpeg` or `.png` file, and write its file name in the speaker's `photo` field. A photo that is not found shows the speaker's initials.
4. Run `pnpm validate:data`.
5. Run `pnpm dev` and open the changed page in both languages: `/` for PT and `/en/` for EN.
6. Run `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
7. Open a pull request into `dev`.

## Update the Eventbrite page

Registration stays on Eventbrite, so the site and Eventbrite can disagree. After you change the schedule or the speakers, update the Eventbrite page too. A script that generates the Eventbrite text from the content files is planned in issue [#25](https://github.com/Nucleo-Estudantes-Informatica-ISEP/nei-talks-web/issues/25).

## Publish

A reviewed pull request from `dev` into `main` deploys the site. See [Deployment](deployment.md).
