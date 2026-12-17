import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  dictionaries,
  getLangFromPath,
  localize,
  localizedPath,
  useTranslations,
} from "./translations.ts";

describe("translations", () => {
  it("keeps the same keys in every language", () => {
    assert.deepEqual(
      Object.keys(dictionaries.en).sort(),
      Object.keys(dictionaries.pt).sort(),
    );
  });

  it("serves PT at the root and EN under /en/", () => {
    assert.equal(getLangFromPath("/"), "pt");
    assert.equal(getLangFromPath("/palestrantes"), "pt");
    assert.equal(getLangFromPath("/en"), "en");
    assert.equal(getLangFromPath("/en/speakers"), "en");
    assert.equal(getLangFromPath("/pt/speakers"), "pt");
  });

  it("builds localized paths", () => {
    assert.equal(localizedPath("/", "pt"), "/");
    assert.equal(localizedPath("/", "en"), "/en/");
    assert.equal(localizedPath("/speakers", "en"), "/en/speakers");
  });

  it("picks the text of a language", () => {
    assert.equal(localize({ pt: "Olá", en: "Hi" }, "en"), "Hi");
  });

  it("fills placeholders", () => {
    assert.equal(useTranslations("pt")("day.label", { n: 2 }), "Dia 2");
    assert.equal(useTranslations("en")("day.label", { n: 2 }), "Day 2");
  });

  it("translates by language", () => {
    assert.notEqual(
      useTranslations("pt")("nav.schedule"),
      useTranslations("en")("nav.schedule"),
    );
  });
});
