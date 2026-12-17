import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  dictionaries,
  getLangFromPath,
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

  it("translates by language", () => {
    assert.notEqual(
      useTranslations("pt")("home.placeholder.text"),
      useTranslations("en")("home.placeholder.text"),
    );
  });
});
