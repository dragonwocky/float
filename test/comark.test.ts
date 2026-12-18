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

test("toComark writes highlight, sub and super in their syntax where it'd be read, and kbd as its tag", () => {
  assert.equal(
    write(
      p(
        text("⌘", "kbd"),
        text(" "),
        text("hi", "highlight"),
        text(" H"),
        text("2", "subscript"),
        text("O x"),
        text("2", "superscript"),
      ),
    ),
    "<kbd>⌘</kbd> ==hi== H~2~O x^2^",
  );
  // ~sub~ and ^sup^ hold one word of plain text
  assert.equal(write(p(text("a b", "subscript"))), "<sub>a b</sub>");
  assert.equal(write(p(text("x", "superscript", "code"))), "<sup>`x`</sup>");
  assert.equal(write(p(text("a*b", "kbd", "bold"))), "**<kbd>a\\*b</kbd>**");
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
    props: { tone: { type: "text", label: "Tone" }, count: { type: "number", label: "Count" } },
    component: () => null,
  },
  mergeField: {
    label: "Merge field",
    kind: "inline",
    props: { field: { type: "text", label: "Field" } },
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

test("fromComark reads kbd, highlight, sub and super, in their syntax or tags", async () => {
  const marksOf = async (text: string) =>
    (await fromComark(text)).content![0].content!.flatMap(
      (node) => node.marks?.map((mark) => mark.type) ?? [],
    );
  assert.deepEqual(await marksOf("Press <kbd>K</kbd> to ==find **it**==, H~2~O x^2^ ~~gone~~"), [
    "kbd",
    "highlight",
    "highlight",
    "bold",
    "subscript",
    "superscript",
    "strike",
  ]);
  assert.deepEqual(await marksOf("<mark>a</mark> <sub>b</sub> <sup>c</sup>"), [
    "highlight",
    "subscript",
    "superscript",
  ]);
  assert.equal(await back("<kbd>a*b</kbd>"), "<kbd>a\\*b</kbd>");
  assert.equal(await back("<mark>a</mark> <sub>b</sub>"), "==a== ~b~");
  // what would be read as them is escaped, but for == spaced as an operator
  for (const text of ["a\\=\\=b\\=\\= c", "2\\^3 and 4\\^5", "a\\~b c\\~", "x == y"])
    assert.equal(await back(text), text);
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
    "- [x] done\n- not a task",
    "| a |\n|---|\n| <u>K</u> |",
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
  const doc = await fromComark("::callout\nhi\n\n#### Four\n::", components);
  assert.deepEqual(
    doc.content![0].content!.map((node) => node.type),
    ["paragraph", "comark"],
  );
});

test("fromComark reads task lists, tables and emoji", async () => {
  const source = [
    "- [x] done\n- [ ] **not** yet\n  - [ ] nested",
    "| Plan | Builds | Note |\n| :-- | --: | --- |\n| Free | 500 | a \\| b |\n| Pro |  | `x` |",
    "Shipped 🚀",
  ].join("\n\n");
  const doc = await fromComark(source);
  assert.deepEqual(
    doc.content!.map((node) => node.type),
    ["taskList", "table", "paragraph"],
  );
  assert.deepEqual(
    doc.content![0].content!.map((item) => item.attrs!.checked),
    [true, false],
  );
  assert.deepEqual(
    doc.content![1].content![0].content!.map((cell) => [cell.type, cell.attrs!.align]),
    [
      ["tableHeader", "left"],
      ["tableHeader", "right"],
      ["tableHeader", null],
    ],
  );
  assert.equal(toComark(doc), source);
  // a shortcode is read as its emoji
  assert.equal(await back("Shipped :rocket:"), "Shipped 🚀");
  // a task list straight after a bulleted one is marked apart from it
  assert.equal(
    write(
      node("bulletList", [node("listItem", [p(text("a"))])]),
      node("taskList", [node("taskItem", [p(text("b"))], { checked: false })]),
    ),
    "- a\n\n* [ ] b",
  );
});

test("fromComark keeps front matter, and has a paragraph to type in", async () => {
  const text = "---\ntitle: T # why\n---\n\nhi";
  assert.equal((await fromComark(text)).attrs!.frontmatter, "---\ntitle: T # why\n---");
  assert.equal(await back(text), text);
  assert.deepEqual(await fromComark(""), { type: "doc", content: [{ type: "paragraph" }] });
});
