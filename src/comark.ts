// oxlint-disable-next-line typescript/triple-slash-reference -- an ambient declaration of untyped modules, which an import can't bring in
/// <reference path="./markdown-it-plugins.d.ts" />
// needs no DOM, Solid or TipTap, so a server can use it
import type { EditorComponent, EditorComponents, EditorProp } from "./rich";

// a RichEditor's `json`: TipTap's. a component is a node of its name, its props as attrs
type RichText = {
  type: string;
  attrs?: Record<string, any>;
  content?: RichText[];
  marks?: { type: string; attrs?: Record<string, any> }[];
  text?: string;
};

// a RichEditor's `json` as Comark: Markdown, with components as `::name{props}`. what Markdown
// can't hold is left out, e.g. empty paragraphs
const toComark = (doc: RichText) =>
  [doc.attrs?.frontmatter, blocks(doc.content ?? [], 2)].filter(Boolean).join("\n\n");

// colons is how many a container is fenced with: one more than the one it's in
const blocks = (nodes: RichText[], colons: number) => {
  const out: string[] = [];
  let last: string | undefined,
    alternate = false;
  for (const node of nodes) {
    // a list straight after another like it needs another marker, or they'd be read as one
    const other: boolean = kind(node.type) === last && !alternate,
      text: string = block(node, colons, other);
    if (!text) continue;
    out.push(text);
    last = kind(node.type);
    alternate = other;
  }
  return out.join("\n\n");
};

// a task list is marked as a bulleted one is, so one straight after the other would join it
const kind = (type: string) => (type === "taskList" ? "bulletList" : type);

// how Markdown aligns a column, in the line under its heading
const rules: Record<string, string> = { left: ":--", center: ":-:", right: "--:" };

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
    case "taskList":
      return list(
        content,
        colons,
        () => (alternate ? "* " : "- "),
        (item) => `[${item.attrs?.checked ? "x" : " "}] `,
      );
    case "table": {
      const rows = content.map((row) =>
          (row.content ?? []).map((cell) =>
            inline(cell.content?.[0]?.content ?? [], "<br>").replaceAll("|", "\\|"),
          ),
        ),
        width = Math.max(...rows.map((row) => row.length)),
        line = (cells: string[]) =>
          `| ${Array.from({ length: width }, (_, i) => cells[i] ?? "").join(" | ")} |`,
        aligned = (content[0]?.content ?? []).map((cell) => rules[cell.attrs?.align] ?? "---");
      return rows.length
        ? [line(rows[0]), line(aligned), ...rows.slice(1).map(line)].join("\n")
        : "";
    }
    case "codeBlock": {
      const code = content.map((child) => child.text ?? "").join(""),
        fence = "`".repeat(Math.max(3, longestRun(code) + 1)),
        language = /^[^\s`]*/.exec(attrs.language ?? "")![0];
      return `${fence}${language}\n${code}\n${fence}`;
    }
    // kept as it was written
    case "comark":
      return content.map((child) => child.text ?? "").join("");
    // not ---, which can open front matter or a component's props
    case "horizontalRule":
      return "___";
    case "image":
      // Comark keeps an alt's escapes, so only what would end it is, less any \ before it
      return attrs.src
        ? `![${oneLine(attrs.alt ?? "").replace(/\\*([[\]]|$)/g, (_, end) => end && `\\${end}`)}](${target(attrs.src, attrs.title)})`
        : "";
    default: {
      const fence = ":".repeat(colons),
        inner = blocks(content, colons + 1);
      return `${fence}${kebab(node.type)}${props(attrs)}\n${inner && `${inner}\n`}${fence}`;
    }
  }
};

// box is what starts an item's text after its marker, e.g. a task's [x]
const list = (
  items: RichText[],
  colons: number,
  marker: (i: number) => string,
  box: (item: RichText) => string = () => "",
) => {
  // the start of a list that can follow a paragraph without a blank line between them
  const follows = (node: RichText) =>
      (node.type === "bulletList"
        || node.type === "taskList"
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
      // what's under it lines up with its marker's text, not its box's
      return prefix(box(item) + text, start, " ".repeat(start.length)) || start.trimEnd();
    });
  return texts.join(tight ? "\n" : "\n\n");
};

const prefix = (text: string, first: string, rest: string) =>
  text
  && text
    .split("\n")
    .map((line, i) => (line ? (i ? rest : first) + line : (i ? rest : first).trimEnd()))
    .join("\n");

// each mark's delimiter, and the tag used where its delimiter wouldn't be read as one, outermost
// first; one without a delimiter is always its tag
const marks: Record<string, [string, string]> = {
    bold: ["**", "strong"],
    italic: ["*", "em"],
    strike: ["~~", "del"],
    highlight: ["==", "mark"],
    kbd: ["", "kbd"],
    subscript: ["~", "sub"],
    superscript: ["^", "sup"],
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
      text = run(group.nodes, rest, "(", ")", lineBreak);
    // a tag holds its spaces, as a highlight's are drawn
    if (!delimiter) return void (out += text && `<${tag}>${text}</${tag}>`);
    // ~sub~ and ^sup^ hold one word of text, without marks or code, and aren't read beside another
    if (type === "subscript" || type === "superscript") {
      const left = out.at(-1) || before.at(-1) || "",
        plain =
          group.nodes.every((node) => node.type === "text" && !isCode(node))
          && !/\s/.test(text)
          && !text.includes(NOTHING)
          && left !== delimiter
          && following[0] !== delimiter;
      return void (out +=
        text && (plain ? `${delimiter}${text}${delimiter}` : `<${tag}>${text}</${tag}>`));
    }
    const // delimiters don't open before a space, or close after one
      [, open, inside, close] = /^(\s*)(.*?)(\s*)$/s.exec(text)!,
      body = unescapeEnd(inside);
    if (!body) return void (out += text);
    const left = open || out.at(-1) || before.at(-1) || "",
      right = close || following,
      // ***a* b *c*** would close in another order
      tangled =
        type === "bold" && /^\*[^]*(?<!\\)\*[^]*(?<!\\)\*/.test(body) && !whole(group.nodes),
      delimits =
        !tangled
        && left !== delimiter[0]
        && (!PUNCTUATION.test(body[0]) || edge(left))
        && (!PUNCTUATION.test(body.at(-1)!) || edge(right));
    out += delimits
      ? `${open}${delimiter}${body}${delimiter}${close}`
      : `${open}<${tag}>${body}</${tag}>${close}`;
  });
  return out;
};

const whole = (nodes: RichText[]) =>
  nodes.every((node) => node.marks?.some((mark) => mark.type === "italic"));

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
    .replace(/[\\`*~^[\]{]|<(?=[a-z/!?]|$)|&(?=#?\w+;)/gi, "\\$&")
    // == opens or closes a highlight, unless it's spaced on both sides, e.g. a == b
    .replace(/(^|.)(={2,})(?=(.|$))/gsu, (all, left: string, run: string, right: string) =>
      /\s/.test(left) && /\s/.test(right) ? all : left + run.replace(/=/g, "\\="),
    )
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

// Comark's tree: text, or a tag, its attributes and what's in it; a comment's tag is null
type Tree = string | [tag: string | null, attrs: Record<string, any>, ...children: Tree[]];

// loaded when it's first needed, so an app that never reads Comark doesn't ship its parser
const parse = async (text: string, headingIds = false) => {
  const [
      { createMarkdownParser, defineComarkPlugin },
      { default: emoji },
      { default: mark },
      { default: sub },
      { default: sup },
    ] = await Promise.all([
      import("comark"),
      import("comark/plugins/emoji"),
      import("markdown-it-mark"),
      import("markdown-it-sub"),
      import("markdown-it-sup"),
    ]),
    // ==highlight==, ~sub~ and ^sup^
    marks = defineComarkPlugin(() => ({ name: "marks", markdownItPlugins: [mark, sub, sup] })),
    // the lines its blocks start on
    starts: number[] = [],
    lines = defineComarkPlugin(() => ({
      name: "lines",
      markdownItPost: ({ tokens }) => {
        for (const { level, map } of tokens)
          if (!level && map && map[0] !== starts.at(-1)) starts.push(map[0]);
      },
    })),
    read = createMarkdownParser({
      headingIds,
      autoClose: false,
      autoUnwrap: false,
      plugins: [lines(), emoji(), marks()],
    });
  return { nodes: (await read(text)).nodes as Tree[], starts };
};

// an app's component by its name in Comark, and the name it has in components
const named = (components: EditorComponents, tag: string) =>
  Object.entries(components).find(([name]) => kebab(name) === kebab(tag));

// a component's props, by the types it says they are; and whether any couldn't be read
const readProps = (attrs: Record<string, any>, declared: Record<string, EditorProp> = {}) => {
  const values: Record<string, any> = {};
  let lost = false;
  for (const [key, given] of Object.entries(attrs)) {
    if (key === "$") continue;
    const name = key.replace(/^:/, ""),
      prop = Object.hasOwn(declared, name) && declared[name];
    let value = given;
    if (key !== name && typeof given === "string")
      try {
        value = JSON.parse(given);
      } catch {
        value = undefined;
      }
    const type = (prop && prop.type) || "string";
    if (typeof value === "string" && type === "number" && value.trim()) value = Number(value);
    if (type === "boolean" && (value === "true" || value === "false")) value = value === "true";
    if (type === "string" && (typeof value === "number" || typeof value === "boolean"))
      value = `${value}`;
    if (prop && (value === null || (typeof value === type && !Number.isNaN(value))))
      values[name] = value;
    else lost = true;
  }
  return { values, lost };
};

// each of a tree's marks, by its tag
const markOf: Record<string, string> = {
  ...Object.fromEntries(Object.entries(marks).map(([type, [, tag]]) => [tag, type])),
  code: "code",
};

const only = (attrs: Record<string, any>, ...allowed: string[]) =>
  Object.keys(attrs).every((key) => key === "$" || allowed.includes(key));

const textOf = (node: Tree): string =>
  typeof node === "string" ? node : (node.slice(2) as Tree[]).map(textOf).join("");

// what's in a line, or undefined if a RichEditor can't hold all of it
const readInline = (
  nodes: Tree[],
  components: EditorComponents,
  within: NonNullable<RichText["marks"]> = [],
): RichText[] | undefined => {
  const out: RichText[] = [],
    add = (node: RichText) => {
      const last = out.at(-1);
      if (
        node.type === "text"
        && last?.type === "text"
        && JSON.stringify(last.marks) === JSON.stringify(node.marks)
      )
        last.text += node.text!;
      else out.push(node);
    },
    marked = within.length ? { marks: within } : {};
  for (const node of nodes) {
    if (typeof node === "string") {
      if (node) add({ type: "text", text: oneLine(node), ...marked });
      continue;
    }
    const [tag, attrs, ...children] = node;
    if (tag === null) return;
    if (tag === "br" && only(attrs)) {
      add({ type: "hardBreak" });
      continue;
    }
    const link = tag === "a" && attrs.href && only(attrs, "href", "title"),
      type = link ? "link" : only(attrs) ? markOf[tag] : undefined;
    if (type || (tag === "span" && only(attrs) && !children.length)) {
      const mark = link
          ? { type: "link", attrs: { href: attrs.href, title: attrs.title ?? null } }
          : { type: type! },
        inside = readInline(
          children,
          components,
          type ? [...within.filter((one) => one.type !== type), mark] : within,
        );
      if (!inside) return;
      inside.forEach(add);
      continue;
    }
    const [name, component] = named(components, tag) ?? [];
    if (!name || component!.kind !== "inline" || children.length) return;
    const { values, lost } = readProps(attrs, component!.props);
    if (lost) return;
    add({ type: name, attrs: { ...unset(component!), ...values }, ...marked });
  }
  return out;
};

// null where it isn't given, as a default is for a new one
const unset = (component: EditorComponent) =>
  Object.fromEntries(Object.keys(component.props ?? {}).map((name) => [name, null]));

const paragraph = (content: RichText[]): RichText =>
  content.length ? { type: "paragraph", content } : { type: "paragraph" };

const readBlocks = (nodes: Tree[], components: EditorComponents) => {
  const out: RichText[] = [];
  for (const node of nodes) {
    const block = readBlock(node, components);
    if (!block) return;
    out.push(block);
  }
  return out;
};

// a task list's items, each starting with its checkbox; undefined if any isn't a task
const readTasks = (items: Tree[], components: EditorComponents): RichText | undefined => {
  const out: RichText[] = [];
  for (const item of items) {
    if (typeof item === "string" || item[0] !== "li" || item[1].class !== "task-list-item") return;
    if (!only(item[1], "class")) return;
    const [first, ...rest] = item.slice(2) as Tree[];
    if (typeof first === "string" || first?.[0] !== "p") return;
    const [box, ...line] = first.slice(2) as Tree[];
    if (typeof box === "string" || box?.[0] !== "input") return;
    // the space between the box and its text
    if (typeof line[0] === "string") line[0] = line[0].replace(/^ /, "");
    const text = readInline(line, components),
      under = readBlocks(rest, components);
    if (!text || !under) return;
    out.push({
      type: "taskItem",
      attrs: { checked: box[1][":checked"] === "true" },
      content: [paragraph(text), ...under],
    });
  }
  return { type: "taskList", content: out };
};

// a block, or undefined if a RichEditor can't hold all of it
const readBlock = (node: Tree, components: EditorComponents): RichText | undefined => {
  if (typeof node === "string" || node[0] === null) return;
  const [tag, attrs, ...children] = node;
  // a line that's only a mark's tag, e.g. <kbd>, isn't in a paragraph
  if (attrs.$?.html && !attrs.$.block && markOf[tag]) {
    const content = readInline([node], components);
    return content && paragraph(content);
  }
  // HTML, which would come back as Markdown
  if (attrs.$?.html) return;
  const line = () => readInline(children, components),
    // at least a paragraph, to type in
    inside = () => {
      const found = readBlocks(children, components);
      return found && (found.length ? found : [paragraph([])]);
    };
  switch (tag) {
    case "p": {
      const [image] = children;
      if (children.length === 1 && typeof image !== "string" && image[0] === "img") {
        const { src, alt, title } = image[1];
        return src && only(attrs) && only(image[1], "src", "alt", "title")
          ? {
              type: "image",
              attrs: {
                src,
                // Comark keeps its escapes
                alt: alt ? alt.replace(/\\([[\]]|\\$)/g, "$1") : null,
                title: title ?? null,
              },
            }
          : undefined;
      }
      const content = only(attrs) && line();
      return content ? paragraph(content) : undefined;
    }
    case "h1":
    case "h2":
    case "h3": {
      const content = only(attrs) && line();
      return content ? { type: "heading", attrs: { level: Number(tag[1]) }, content } : undefined;
    }
    case "hr":
      return only(attrs) ? { type: "horizontalRule" } : undefined;
    case "blockquote": {
      const content = only(attrs) && inside();
      return content ? { type: "blockquote", content } : undefined;
    }
    case "ul":
      if (attrs.class === "contains-task-list" && only(attrs, "class"))
        return readTasks(children, components);
    // fallthrough
    case "ol": {
      if (!only(attrs, ...(tag === "ol" ? ["start"] : []))) return;
      const items: RichText[] = [];
      for (const item of children) {
        if (typeof item === "string" || item[0] !== "li" || !only(item[1])) return;
        const content = readBlocks(item.slice(2) as Tree[], components);
        // an item starts with a line of text
        if (!content || (content.length && content[0].type !== "paragraph")) return;
        items.push({ type: "listItem", content: content.length ? content : [paragraph([])] });
      }
      return tag === "ul"
        ? { type: "bulletList", content: items }
        : { type: "orderedList", attrs: { start: Number(attrs.start ?? 1) }, content: items };
    }
    case "table": {
      if (!only(attrs)) return;
      const rows: RichText[] = [];
      for (const part of children) {
        if (typeof part === "string" || !["thead", "tbody"].includes(part[0]!) || !only(part[1]))
          return;
        for (const row of part.slice(2) as Tree[]) {
          if (typeof row === "string" || row[0] !== "tr" || !only(row[1])) return;
          const cells: RichText[] = [];
          for (const cell of row.slice(2) as Tree[]) {
            if (typeof cell === "string" || !["th", "td"].includes(cell[0]!)) return;
            const align = /^text-align:(left|center|right)$/.exec(cell[1].style ?? "")?.[1],
              line = readInline(cell.slice(2) as Tree[], components);
            if (!only(cell[1], "style") || (cell[1].style && !align) || !line) return;
            cells.push({
              type: cell[0] === "th" ? "tableHeader" : "tableCell",
              attrs: { align: align ?? null },
              content: [paragraph(line)],
            });
          }
          rows.push({ type: "tableRow", content: cells });
        }
      }
      return rows.length ? { type: "table", content: rows } : undefined;
    }
    case "pre": {
      if (!only(attrs, "language")) return;
      const text = textOf(node);
      return {
        type: "codeBlock",
        attrs: { language: attrs.language ?? null },
        ...(text && { content: [{ type: "text", text }] }),
      };
    }
  }
  const [name, component] = named(components, tag) ?? [];
  if (!name) return;
  // alone on its line, one isn't in a paragraph
  if (component!.kind === "inline") {
    const content = readInline([node], components);
    return content && paragraph(content);
  }
  const { values, lost } = readProps(attrs, component!.props);
  if (lost || (component!.kind === "block" && children.length)) return;
  const content = component!.kind === "container" ? inside() : undefined;
  if (component!.kind === "container" && !content) return;
  return { type: name, attrs: { ...unset(component!), ...values }, ...(content && { content }) };
};

// a block kept as it's written
const kept = (text: string): RichText => ({ type: "comark", content: [{ type: "text", text }] });

// without where its blocks are, to compare
const bare = (nodes: Tree[]) =>
  JSON.stringify(nodes, (key, value) => (key === "$" ? undefined : value));

// where a link like [this][one] goes, which is elsewhere in the text; not a footnote's [^1]:
const DEFINITION = /^[\s>*+\-\d.)]*(\[(?!\^)[^\]]+\]:\s*\S.*?)\s*$/;

const FRONTMATTER = /^---[ \t]*\n(?:[^]*?\n)?---[ \t]*(?=\n|$)/;

// text as a RichEditor's `json`. components are the ones it's edited with: a block that has any
// other, or that it can't hold, e.g. a callout, is kept as it's written, as a comark node, which
// toComark writes back
const fromComark = async (given: string, components: EditorComponents = {}): Promise<RichText> => {
  const text = given.replace(/\r\n?/g, "\n"),
    frontmatter = FRONTMATTER.exec(text)?.[0],
    definitions = text.split("\n").flatMap((line) => DEFINITION.exec(line)?.[1] ?? []);

  // after a blank line, so a rule at its start isn't read as front matter
  const parsed = (text: string) => parse(["", text, ...definitions].join("\n\n"));

  // its blocks, or undefined if they can't be told apart
  const read = async (text: string): Promise<RichText[] | undefined> => {
    const { nodes, starts } = await parsed(text),
      lines = ["", "", ...text.split("\n")],
      from = starts.filter((line) => line < lines.length),
      out: RichText[] = [];
    let at = 0;
    for (const node of nodes) {
      const upTo = (to: number) =>
          lines
            .slice(from[at], from[to])
            .join("\n")
            .replace(/^(?:[ \t]*\n)+|\s+$/g, ""),
        reads = async (to: number) => bare((await parsed(upTo(to))).nodes) === bare([node]);
      let to = at + 1;
      // HTML can go on past a blank line: until it reads as it does here, with what closes it
      if (from.length !== nodes.length) {
        while (!(await reads(to))) if (++to > from.length) return;
        while (to < from.length && (await reads(to + 1))) to++;
      }
      const raw = upTo(to);
      out.push(
        readBlock(node, components)
          ?? (await readAround(node as Tree & unknown[], raw))
          ?? kept(raw),
      );
      at = to;
    }
    return at === from.length ? out : undefined;
  };

  // a container whose own props can be held, but not all that's in it, so only that is kept
  const readAround = async (
    [tag, attrs, ...children]: Tree & unknown[],
    raw: string,
  ): Promise<RichText | undefined> => {
    const lines = raw.split("\n");
    if (!/^:{2,}[\w-]/.test(lines[0]) || !/^:{2,}$/.test(lines.at(-1)!)) return;
    const around = readBlock([tag, attrs] as Tree, components);
    if (!around) return;
    // its props can be on lines of their own
    const within = lines.slice(1, -1).join("\n").replace(FRONTMATTER, "");
    // its slots are its, rather than its children
    if (bare((await parsed(within)).nodes) !== bare(children as Tree[])) return;
    const content = await read(within);
    return content && { ...around, content };
  };

  let content: RichText[] | undefined;
  // conflicts are resolved as text, as Markdown would read their markers as headings
  if (!/^(?:<{7} |>{7} )/m.test(text))
    content = await read(text.slice(frontmatter?.length ?? 0)).catch(() => undefined);
  if (!content) return { type: "doc", content: [text.trim() ? kept(text) : paragraph([])] };
  // a kept block can link to what's defined elsewhere; links in the rest have their addresses
  const source = JSON.stringify(content),
    missing = definitions.filter((line) => !source.includes(JSON.stringify(line).slice(1, -1)));
  if (missing.length && source.includes('"type":"comark"')) content.push(kept(missing.join("\n")));
  return {
    type: "doc",
    ...(frontmatter && { attrs: { frontmatter } }),
    content: content.length ? content : [paragraph([])],
  };
};

export { fromComark, toComark, type RichText };
// Comark's own, which the package doesn't export
export { named, parse, readProps, textOf, type Tree };
