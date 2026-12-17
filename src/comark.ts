// imports nothing, so a server can use it without a DOM, Solid or TipTap

// a RichEditor's value: TipTap's JSON. a component is a node of its name, its props as attrs
type RichText = {
  type: string;
  attrs?: Record<string, any>;
  content?: RichText[];
  marks?: { type: string; attrs?: Record<string, any> }[];
  text?: string;
};

// a RichEditor's value as Comark: Markdown, with components as `::name{props}`. what Markdown
// can't hold is left out, e.g. empty paragraphs
const toComark = (doc: RichText) => blocks(doc.content ?? [], 2);

// colons is how many a container is fenced with: one more than the one it's in
const blocks = (nodes: RichText[], colons: number) => {
  const out: string[] = [];
  let last: string | undefined,
    alternate = false;
  for (const node of nodes) {
    // a list straight after another like it needs another marker, or they'd be read as one
    const other: boolean = node.type === last && !alternate,
      text: string = block(node, colons, other);
    if (!text) continue;
    out.push(text);
    last = node.type;
    alternate = other;
  }
  return out.join("\n\n");
};

const block = (node: RichText, colons: number, alternate: boolean): string => {
  const content = node.content ?? [],
    attrs = node.attrs ?? {};
  switch (node.type) {
    case "paragraph":
      return inline(content);
    case "heading": {
      // on one line, and without a last # read as the heading's end
      const text = inline(content, "<br>").replace(/#$/, "\\#");
      return text && `${"#".repeat(attrs.level ?? 1)} ${text}`;
    }
    case "blockquote":
      return prefix(blocks(content, colons), "> ", "> ");
    case "bulletList":
      return list(content, colons, () => (alternate ? "* " : "- "));
    case "orderedList":
      return list(content, colons, (i) => `${(attrs.start ?? 1) + i}${alternate ? ")" : "."} `);
    case "codeBlock": {
      const code = content.map((child) => child.text ?? "").join(""),
        fence = "`".repeat(Math.max(3, longestRun(code) + 1)),
        language = /^[^\s`]*/.exec(attrs.language ?? "")![0];
      return `${fence}${language}\n${code}\n${fence}`;
    }
    // not ---, which can open front matter or a component's props
    case "horizontalRule":
      return "___";
    case "image":
      // Comark keeps an alt's escapes, so only what would end it is
      return attrs.src
        ? `![${oneLine(attrs.alt ?? "").replace(/[[\]]|\\$/g, "\\$&")}](${target(attrs.src, attrs.title)})`
        : "";
    default: {
      const fence = ":".repeat(colons),
        inner = blocks(content, colons + 1);
      return `${fence}${kebab(node.type)}${props(attrs)}\n${inner && `${inner}\n`}${fence}`;
    }
  }
};

const list = (items: RichText[], colons: number, marker: (i: number) => string) => {
  // the start of a list that can follow a paragraph without a blank line between them
  const follows = (node: RichText) =>
      (node.type === "bulletList"
        || (node.type === "orderedList" && (node.attrs?.start ?? 1) === 1))
      && !!node.content?.[0]?.content?.[0]?.content?.length,
    // tight, unless an item holds more than a line and a list under it
    tight = items.every((item) =>
      (item.content ?? []).every((child, i) =>
        i ? i === 1 && follows(child) : child.type === "paragraph",
      ),
    ),
    texts = items.map((item, i) => {
      const [first, ...rest] = item.content ?? [],
        text =
          tight && first
            ? [inline(first.content ?? []), ...rest.map((child) => block(child, colons, false))]
                .filter(Boolean)
                .join("\n")
            : blocks(item.content ?? [], colons),
        start = marker(i);
      return prefix(text, start, " ".repeat(start.length)) || start.trimEnd();
    });
  return texts.join(tight ? "\n" : "\n\n");
};

const prefix = (text: string, first: string, rest: string) =>
  text
  && text
    .split("\n")
    .map((line, i) => ((i ? rest : first) + line).trimEnd())
    .join("\n");

// each mark's delimiter, and the tag used where its delimiter wouldn't be read as one, outermost first
const marks: Record<string, [string, string]> = {
    bold: ["**", "strong"],
    italic: ["*", "em"],
    strike: ["~~", "del"],
  },
  order = ["link", ...Object.keys(marks)];

const inline = (nodes: RichText[], lineBreak = "\\\n") => {
  // a break at either end breaks nothing
  const breaks = (node: RichText) =>
      node.type === "hardBreak" || (node.type === "text" && !node.text?.trim() && !isCode(node)),
    from = nodes.findIndex((node) => !breaks(node)),
    to = nodes.findLastIndex((node) => !breaks(node));
  return from < 0 ? "" : run(nodes.slice(from, to + 1), order, "", "", lineBreak).trim();
};

const isCode = (node: RichText) => !!node.marks?.some((mark) => mark.type === "code");

// nodes within the same marks, as one run each; before and after are the characters around them
const run = (
  nodes: RichText[],
  [type, ...rest]: string[],
  before: string,
  after: string,
  lineBreak: string,
): string => {
  if (!type) return nodes.reduce((out, node) => out + leaf(node, out || before, lineBreak), "");
  const groups: { mark?: string; attrs?: Record<string, any>; nodes: RichText[] }[] = [];
  for (const node of nodes) {
    const found = node.marks?.find((mark) => mark.type === type),
      mark = found && JSON.stringify([found.attrs?.href, found.attrs?.title]),
      last = groups.at(-1);
    if (last && last.mark === mark) last.nodes.push(node);
    else groups.push({ mark, attrs: found?.attrs, nodes: [node] });
  }
  let out = "";
  groups.forEach((group, i) => {
    const next = groups[i + 1]?.nodes[0],
      // what's next begins with its text, or with some mark or component's punctuation
      following = !next
        ? after
        : next.marks?.some((mark) => rest.includes(mark.type)) || isCode(next)
          ? "*"
          : (next.text?.[0] ?? "*"),
      // an ! before a link would make it an image
      previous =
        type === "link" && group.mark && out.endsWith("!") ? out.slice(0, -1) + "\\!" : out;
    out = previous;
    if (group.mark === undefined)
      return void (out += run(group.nodes, rest, out || before, following, lineBreak));
    if (type === "link") {
      const text = run(group.nodes, rest, "[", "]", lineBreak);
      const { href, title } = group.attrs ?? {};
      return void (out += href ? `[${text}](${target(href, title)})` : text);
    }
    const [delimiter, tag] = marks[type],
      text = run(group.nodes, rest, "(", ")", lineBreak),
      // delimiters don't open before a space, or close after one
      [, open, inside, close] = /^(\s*)(.*?)(\s*)$/s.exec(text)!,
      body = unescapeEnd(inside);
    if (!body) return void (out += text);
    const left = open || out.at(-1) || before.at(-1) || "",
      right = close || following,
      delimits =
        left !== delimiter[0]
        && (!PUNCTUATION.test(body[0]) || edge(left))
        && (!PUNCTUATION.test(body.at(-1)!) || edge(right));
    out += delimits
      ? `${open}${delimiter}${body}${delimiter}${close}`
      : `${open}<${tag}>${body}</${tag}>${close}`;
  });
  return out;
};

const PUNCTUATION = /[\p{P}\p{S}]/u,
  edge = (char: string) => !char || /[\s\p{P}\p{S}]/u.test(char);

// Comark takes a delimiter two after a \ to be escaped, and adds another, so what's last is an entity
const unescapeEnd = (text: string) =>
  text.replace(
    /(\\+)(.)$/su,
    (_, slashes: string, last: string) =>
      `${slashes.slice(slashes.length % 2)}&#${last.codePointAt(0)};`,
  );

// an empty span, which parts what's either side of it without being seen
const NOTHING = "[]{}";

// text, a line break or a component within a line; before is what's been written before it
const leaf = (node: RichText, before: string, lineBreak: string) => {
  if (node.type === "hardBreak") return lineBreak;
  if (node.type !== "text") {
    // one is only read after a space or an opening mark; so something empty stands in for it
    const apart = !before || /[\s\p{Ps}"'*_\]})>]$/u.test(before) ? "" : NOTHING;
    return `${apart}:${kebab(node.type)}${props(node.attrs ?? {}) || "{}"}`;
  }
  const text = oneLine(node.text ?? ""),
    starts = !before || before.endsWith("\n");
  if (isCode(node)) {
    // as short as can be told from the text's own, as three at the start of a line hide the ::
    // after them from Comark
    const runs = new Set((text.match(/`+/g) ?? []).map((ticks) => ticks.length));
    let length = 1;
    while (runs.has(length)) length++;
    const fence = "`".repeat(length),
      pad = /^`|`$|^ .*\S.* $/.test(text) ? " " : "";
    return `${starts && length > 2 ? NOTHING : ""}${fence}${pad}${text}${pad}${fence}`;
  }
  return starts ? escapeStart(escape(text.trimStart())) : escape(text);
};

const oneLine = (text: string) => text.replace(/\s*\n\s*/g, " "),
  longestRun = (text: string) => Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));

// what would be read as syntax within a line; an _ or a : inside a word isn't
const escape = (text: string) =>
  text
    .replace(/[\\`*~[\]{]|<(?=[a-z/!?]|$)|&(?=#?\w+;)/gi, "\\$&")
    // Comark reads even an escaped one as a comment, so it's parted
    .replaceAll("<!--", `<${NOTHING}!--`)
    .replace(/(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu, "\\_")
    .replace(/(?<![\p{L}\p{N}]):(?=[a-z$])/giu, "\\:");

// what would be read as a heading, quote, list, rule, table or component at the start of a line
const escapeStart = (text: string) =>
  text.replace(/^(?:[#>|=:]|[-+](?=[\s-]|$))/, "\\$&").replace(/^(\d+)([.)])(?=\s|$)/, "$1\\$2");

// a link's or an image's address, and its title
const target = (href: string, title?: string | null) =>
  href
    .trim()
    .replace(
      /[\s()<>\\]/g,
      (char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0").toUpperCase()}`,
    )
    .replace(/&(?=#?\w+;)/g, "\\&")
  + (title ? ` "${oneLine(title).replace(/["\\<&]/g, "\\$&")}"` : "");

// as Comark names components, e.g. MergeField is merge-field
const kebab = (name: string) => name.replace(/([a-z\d])([A-Z])/g, "$1-$2").toLowerCase();

// {title="Hi" :count="2" open}; a : before the name marks its value as JSON
const props = (attrs: Record<string, any>) => {
  const written = Object.entries(attrs)
    .filter(([, value]) => value !== null && value !== undefined)
    .map(([name, value]) => {
      if (value === true) return name;
      // Comark keeps a \ in a quoted value, and ends it at the next quote, so those are JSON's \u
      if (typeof value === "string" && !/[\\\n\r"`]/.test(value)) return `${name}="${value}"`;
      return `:${name}='${JSON.stringify(value).replaceAll("'", "\\u0027").replaceAll("`", "\\u0060")}'`;
    });
  return written.length ? `{${written.join(" ")}}` : "";
};

export { toComark, type RichText };
