import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  absoluteUrl,
  isoDate,
  localizedTextSchema,
  routeSlug,
  timeOfDay,
} from "./primitives.schema.ts";

describe("primitives", () => {
  it("requires text in every language", () => {
    assert.ok(localizedTextSchema.safeParse({ pt: "Olá", en: "Hi" }).success);
    assert.ok(!localizedTextSchema.safeParse({ pt: "Olá" }).success);
    assert.ok(!localizedTextSchema.safeParse({ pt: "Olá", en: "" }).success);
  });

  it("accepts only lowercase kebab-case slugs", () => {
    assert.ok(routeSlug.safeParse("ana-silva").success);
    assert.ok(!routeSlug.safeParse("Ana Silva").success);
    assert.ok(!routeSlug.safeParse("").success);
  });

  it("accepts only real calendar dates", () => {
    assert.ok(isoDate.safeParse("2027-06-17").success);
    assert.ok(!isoDate.safeParse("2027-13-01").success);
    assert.ok(!isoDate.safeParse("17/06/2027").success);
  });

  it("accepts only HH:MM times", () => {
    assert.ok(timeOfDay.safeParse("09:30").success);
    assert.ok(!timeOfDay.safeParse("24:00").success);
    assert.ok(!timeOfDay.safeParse("9:30").success);
  });

  it("accepts only absolute URLs", () => {
    assert.ok(absoluteUrl.safeParse("https://example.com/a").success);
    assert.ok(!absoluteUrl.safeParse("/a").success);
  });
});
