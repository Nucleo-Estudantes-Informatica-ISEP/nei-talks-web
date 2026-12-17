// Validates every content file against its schema. Exits with 1 on the first
// problem so that `pnpm typecheck` and CI fail on a broken content file.
//
// Register new content files in `registry` together with their schema.
import { z } from "zod";
import en from "../src/i18n/en.json" with { type: "json" };
import pt from "../src/i18n/pt.json" with { type: "json" };
import conference from "../src/data/conference.json" with { type: "json" };
import { conferenceSchema } from "../src/data/conference.schema.ts";

const dictionarySchema = z.record(z.string(), z.string().min(1));

const registry: { name: string; data: unknown; schema: z.ZodType }[] = [
  { name: "src/i18n/pt.json", data: pt, schema: dictionarySchema },
  { name: "src/i18n/en.json", data: en, schema: dictionarySchema },
  {
    name: "src/data/conference.json",
    data: conference,
    schema: conferenceSchema,
  },
];

const problems: string[] = [];

for (const { name, data, schema } of registry) {
  const result = schema.safeParse(data);
  if (!result.success) {
    problems.push(`${name}:\n${z.prettifyError(result.error)}`);
  }
}

// Every key must exist in both languages.
const ptKeys = new Set(Object.keys(pt));
const enKeys = new Set(Object.keys(en));
for (const key of ptKeys) {
  if (!enKeys.has(key)) problems.push(`src/i18n/en.json: missing key "${key}"`);
}
for (const key of enKeys) {
  if (!ptKeys.has(key)) problems.push(`src/i18n/pt.json: missing key "${key}"`);
}

if (problems.length > 0) {
  console.error(problems.join("\n\n"));
  process.exit(1);
}

console.log(`Validated ${registry.length} content files.`);
