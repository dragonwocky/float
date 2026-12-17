import assert from "node:assert/strict";
import { test } from "node:test";

import { toComark, type RichText } from "../src/comark.ts";

const text = (value: string, ...marks: string[]): RichText => ({
    type: "text",
    text: value,
    marks: marks.map((type) => ({ type })),
  }),
  node = (type: string, content?: RichText[], attrs?: RichText["attrs"]): RichText => ({
    type,
    content,
    attrs,
  }),
  p = (...content: RichText[]) => node("paragraph", content),
  write = (...content: RichText[]) => toComark(node("doc", content)),
  link = (value: string, attrs: RichText["attrs"]): RichText => ({
    type: "text",
    text: value,
    marks: [{ type: "link", attrs }],
  });

test("toComark writes each kind of block", () => {
  assert.equal(
    write(
      node("heading", [text("Title")], { level: 2 }),
      p(text("One"), node("hardBreak"), text("two")),
      p(),
      node("blockquote", [p(text("a")), p(text("b"))]),
      node("codeBlock", [text("a ``` b")], { language: "ts" }),
      node("horizontalRule"),
      node("image", undefined, { src: "/a b.png", alt: "A [b]", title: 'Say "hi"' }),
    ),
    [
      "## Title",
      "One\\\ntwo",
      "> a\n>\n> b",
      "````ts\na ``` b\n````",
      "___",
      '![A \\[b\\]](/a%20b.png "Say \\"hi\\"")',
    ].join("\n\n"),
  );
  assert.equal(write(p()), "");
});

test("toComark writes lists, tight or loose, nested and side by side", () => {
  const item = (...content: RichText[]) => node("listItem", content),
    a = item(p(text("a"))),
    b = item(p(text("b")), node("bulletList", [a]));
  assert.equal(write(node("orderedList", [a, b], { start: 3 })), "3. a\n4. b\n   - a");
  assert.equal(
    write(node("bulletList", [item(p(text("a")), p(text("b"))), a])),
    "- a\n\n  b\n\n- a",
  );
  // an empty paragraph between them is left out, so their markers differ
  assert.equal(
    write(node("bulletList", [a]), p(), node("bulletList", [a]), node("bulletList", [a])),
    "- a\n\n* a\n\n- a",
  );
});

test("toComark nests marks, and writes tags where delimiters wouldn't be read", () => {
  assert.equal(
    write(p(text("a", "bold"), text("b", "bold", "italic"), text(" c ", "bold"), text("d"))),
    "**a*b* c** d",
  );
  assert.equal(write(p(text("a", "bold"), text("b", "italic"))), "**a**<em>b</em>");
  assert.equal(write(p(text("(a)", "bold"), text("b"))), "<strong>(a)</strong>b");
  assert.equal(write(p(text("a`b", "code"))), "``a`b``");
  assert.equal(
    write(p(text("Hi!"), link("x", { href: "/a (b)", title: "T" }))),
    'Hi\\![x](/a%20%28b%29 "T")',
  );
});

test("toComark escapes what would be read as syntax, and nothing else", () => {
  assert.equal(
    write(p(text("# 2 * 3 < 4 [x] {a} snake_case _b_ :c at 10:30"))),
    "\\# 2 \\* 3 < 4 \\[x\\] \\{a} snake_case \\_b\\_ \\:c at 10:30",
  );
  assert.equal(
    write(p(text("1. a")), p(text("- b")), p(text("::c"))),
    "1\\. a\n\n\\- b\n\n\\:\\:c",
  );
});

test("toComark writes components, their names in kebab case and their props by type", () => {
  assert.equal(
    write(
      node("callout", [p(text("a")), node("MyCard", [p(text("b"))]), node("chart")], {
        title: "It's",
        count: 2,
        open: true,
        closed: false,
        none: null,
        quote: 'Say "it\'s"',
      }),
    ),
    [
      `::callout{title="It's" :count='2' open :closed='false' :quote='"Say \\"it\\u0027s\\""'}`,
      "a\n\n:::my-card\nb\n:::\n\n:::chart\n:::\n::",
    ].join("\n"),
  );
  assert.equal(
    write(p(text("Hi"), node("mergeField", undefined, { field: "name" }), node("now"), text("s"))),
    'Hi[]{}:merge-field{field="name"}:now{}s',
  );
});
