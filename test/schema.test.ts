import assert from "node:assert/strict";
import { test } from "node:test";

import { blank, check, read, write, type Schema } from "../src/schema.ts";

const post = {
  title: { type: "text", label: "Title", min: 3 },
  slug: { type: "text", label: "Slug", pattern: "[a-z\\-]+" },
  views: { type: "number", label: "Views", default: 0, max: 100 },
  draft: { type: "boolean", label: "Draft", default: true },
  tone: {
    type: "choice",
    label: "Tone",
    optional: true,
    options: [
      { value: "info", label: "Info" },
      { value: "warning", label: "Warning" },
    ],
  },
  tags: { type: "tags", label: "Tags", optional: true },
  when: { type: "dates", label: "When", optional: true },
  seo: { type: "group", label: "SEO", fields: { image: { type: "text", label: "Image" } } },
  items: {
    type: "list",
    label: "Items",
    view: "table",
    of: { name: { type: "text", label: "Name" }, price: { type: "number", label: "Price" } },
  },
} as const satisfies Schema;

test("read turns what's written into each field's type, and fills what's missing with null", () => {
  const { value, lost } = read(post, {
    title: "Hello",
    views: "12",
    draft: "false",
    tone: "info",
    tags: ["a", "b"],
    when: { from: "2026-01-01", to: "2026-01-02" },
    seo: { image: "a.png" },
    items: [{ name: "Tea", price: "4" }],
  });
  assert.equal(lost, false);
  assert.deepEqual(value, {
    title: "Hello",
    slug: null,
    views: 12,
    draft: false,
    tone: "info",
    tags: ["a", "b"],
    when: { from: "2026-01-01", to: "2026-01-02" },
    seo: { image: "a.png" },
    items: [{ name: "Tea", price: 4 }],
  });
});

test("read writes numbers and booleans as text for a text field", () => {
  assert.equal(read(post, { title: 12 }).value.title, "12");
  assert.equal(read(post, { title: true }).value.title, "true");
});

test("read says what it lost: an unknown key, a choice that isn't an option, a wrong type", () => {
  assert.equal(read(post, { other: 1 }).lost, true);
  const choice = read(post, { tone: "danger" });
  assert.equal(choice.lost, true);
  assert.equal(choice.value.tone, null);
  assert.equal(read(post, { views: "many" }).lost, true);
  assert.equal(read(post, { tags: "a" }).lost, true);
  assert.equal(read(post, { items: [{ price: "x" }] }).lost, true);
});

test("a choice without options in the schema takes any string, as the app gives them", () => {
  const schema = { author: { type: "choice", label: "Author" } } as const satisfies Schema;
  assert.deepEqual(read(schema, { author: "ada" }), { value: { author: "ada" }, lost: false });
});

test("write keeps the schema's order, and leaves out what's empty or its default", () => {
  const written = write(post, {
    ...blank(post),
    items: [{ name: "Tea", price: 4 }],
    title: "Hello",
    seo: { image: "a.png" },
  });
  assert.deepEqual(written, {
    title: "Hello",
    seo: { image: "a.png" },
    items: [{ name: "Tea", price: 4 }],
  });
  assert.deepEqual(Object.keys(written), ["title", "seo", "items"]);
});

test("blank gives each default, a group's own, an empty list, and null for the rest", () => {
  assert.deepEqual(blank(post), {
    title: null,
    slug: null,
    views: 0,
    draft: true,
    tone: null,
    tags: null,
    when: null,
    seo: { image: null },
    items: [],
  });
});

test("check finds empty required fields, and ones outside their min, max or pattern, by path", () => {
  assert.deepEqual(check(post, { ...blank(post), items: [{ name: "", price: null }] }), {
    title: "Fill this in.",
    slug: "Fill this in.",
    "seo.image": "Fill this in.",
    "items.0.name": "Fill this in.",
    "items.0.price": "Fill this in.",
  });
  const errors = check(post, {
    ...blank(post),
    title: "Hi",
    slug: "Not a slug",
    views: 101,
    seo: { image: "a.png" },
  });
  assert.equal(errors.title, "Use at least 3 characters.");
  assert.equal(errors.slug, "Use the format asked for.");
  assert.equal(errors.views, "Use 100 or less.");
});

test("check takes the words it's written in", () => {
  const words = {
    required: "Requis.",
    tooShort: () => "",
    tooLong: () => "",
    tooLow: () => "",
    tooHigh: () => "",
    noMatch: "",
  };
  assert.equal(check({ a: { type: "text", label: "A" } }, { a: null }, words).a, "Requis.");
});
