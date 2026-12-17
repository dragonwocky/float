import assert from "node:assert/strict";
import { test } from "node:test";

import { fromComark, toComark, type RichText } from "../src/comark.ts";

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

const components = {
  callout: {
    label: "Callout",
    kind: "container",
    props: { tone: { label: "Tone" }, count: { label: "Count", type: "number" } },
    component: () => null,
  },
  mergeField: {
    label: "Merge field",
    kind: "inline",
    props: { field: { label: "Field" } },
    component: () => null,
  },
} as const;

// what it's written as once it's been read
const back = async (text: string) => toComark(await fromComark(text, components));

test("fromComark reads what toComark writes", async () => {
  const text = [
    "# One *two*",
    'A **bold** [**link**](/x) and `code`,\\\nthen **`both`** :merge-field{field="name"}',
    "- a\n  1. b\n- c",
    "> quoted",
    "```ts\nlet a;\n\n  b();\n```",
    '![alt](/y.png "T")',
    "___",
    "::callout{tone=\"info\" :count='2'}\ninside\n::",
  ].join("\n\n");
  const doc = await fromComark(text, components);
  assert.deepEqual(
    doc.content!.map((node) => node.type),
    [
      "heading",
      "paragraph",
      "bulletList",
      "blockquote",
      "codeBlock",
      "image",
      "horizontalRule",
      "callout",
    ],
  );
  assert.deepEqual(doc.content!.at(-1)!.attrs, { tone: "info", count: 2 });
  assert.equal(toComark(doc), text);
});

test("fromComark writes other Markdown in one style", async () => {
  assert.equal(
    await back("Title\n===\n\n* a\n* b\n\n***\n\n__b__ _i_"),
    "# Title\n\n- a\n- b\n\n___\n\n**b** *i*",
  );
  // a link's address can be elsewhere
  assert.equal(await back("[a][r]\n\n[r]: /x"), "[a](/x)");
});

test("fromComark keeps what a RichEditor can't hold as its source", async () => {
  for (const text of [
    "| a |\n|---|\n| 1 |",
    "- [x] done\n- [ ] not",
    "<details>\n<summary>s</summary>\n\nbody\n\n</details>",
    "> [!NOTE]\n> hi",
    "## Title {#id}",
    "#### Four",
    "a <kbd>K</kbd> b",
    "a footnote[^1]\n\n[^1]: its note",
    '::unknown{a="1"}\nhi\n::',
    '::callout{other="1"}\nhi\n::',
    '::callout{:tone="bound.value"}\nhi\n::',
    "::callout\nhi\n\n#slot\nthere\n::",
    "a\n<<<<<<< before\nb\n=======\nc\n>>>>>>> after",
  ])
    assert.equal(await back(text), text);
  // only that part of a container
  const doc = await fromComark("::callout\nhi\n\n| a |\n|---|\n| 1 |\n::", components);
  assert.deepEqual(
    doc.content![0].content!.map((node) => node.type),
    ["paragraph", "comark"],
  );
});

test("fromComark keeps front matter, and has a paragraph to type in", async () => {
  const text = "---\ntitle: T # why\n---\n\nhi";
  assert.equal((await fromComark(text)).attrs!.frontmatter, "---\ntitle: T # why\n---");
  assert.equal(await back(text), text);
  assert.deepEqual(await fromComark(""), { type: "doc", content: [{ type: "paragraph" }] });
});
