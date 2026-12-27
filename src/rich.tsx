import { render, type JSX } from "@solidjs/web";
import {
  Extension,
  InputRule,
  Mark,
  markInputRule,
  Node,
  mergeAttributes,
  type CommandProps,
  type Editor,
  type Extensions,
  type NodeViewRenderer,
} from "@tiptap/core";
import Code from "@tiptap/extension-code";
import CodeBlock from "@tiptap/extension-code-block";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import { Slice, type Node as ProseNode } from "@tiptap/pm/model";
import { Plugin, Selection } from "@tiptap/pm/state";
import {
  CellSelection,
  TableMap,
  isInTable,
  moveTableColumn,
  moveTableRow,
  selectedRect,
} from "@tiptap/pm/tables";
import type { EditorView } from "@tiptap/pm/view";
import StarterKit from "@tiptap/starter-kit";
import {
  createEffect,
  createMemo,
  createSignal,
  onCleanup,
  Show,
  runWithOwner,
  type Component,
  type Owner,
} from "solid-js";

import { fromComark, toComark } from "./comark";
import Button from "./components/Button";
import { boxClass, Ticks } from "./components/Checkbox";
import ContextMenu, { ContextMenuItems, useContextMenu } from "./components/ContextMenu";
import { createMenu } from "./components/Menu";
import Select from "./components/Select";
import Separator from "./components/Separator";
import { paint } from "./highlight";
import { useLocale } from "./locale";
import { pointerAt } from "./pointer";
import { createReorder, Grip, gripClass, steps, stepsAcross } from "./rows";
import { read, type Schema } from "./schema";
import { linkClass, richClass, surfaceClass } from "./styles";

// what a RichEditor's formatted text is made of: TipTap's schema, drawn as Float's text is, and an
// app's components

// a component of the app's own, written as ::name{props} in Comark
type EditorComponent = {
  /** Its name in the Insert and slash menus, and in the dialog that edits it, e.g. Callout. */
  label: string;
  /** Under its label in those menus. */
  description?: string;
  /**
   * Beside its label in those menus, e.g. `() => <InfoCircleIcon />`.
   * @default a widget
   */
  icon?: () => JSX.Element;
  /** Whether it holds blocks, edited in place, is a block with none, or sits in a line of text. */
  kind: "container" | "block" | "inline";
  /**
   * Its settings, as a schema's fields, e.g. `{ tone: { type: "choice", label: "Tone", options } }`,
   * drawn in the dialog that edits it; without any, it has no dialog.
   */
  props?: Schema;
  /** Draws it, given its props, and its `children` if it's a container. */
  component: Component<any>;
};

type EditorComponents = Record<string, EditorComponent>;

// the selected lines as Comark, each its source as toComark writes it, e.g. ==this== for a
// highlight, to edit as it's written; one already Comark, or that can't be, e.g. a list item's first
// line, is left
const asComark = ({ state, tr, dispatch }: CommandProps) => {
  const type = state.schema.nodes.comark,
    found: { node: ProseNode; pos: number }[] = [];
  tr.doc.nodesBetween(tr.selection.from, tr.selection.to, (node, pos) => {
    if (!node.isTextblock) return true;
    const $pos = tr.doc.resolve(pos),
      index = $pos.index();
    if (node.type !== type && $pos.parent.canReplaceWith(index, index + 1, type))
      found.push({ node, pos });
    return false;
  });
  if (!found.length) return false;
  if (!dispatch) return true;
  const last = found.at(-1)!,
    steps = tr.steps.length;
  // last first, so the others' positions hold
  for (const { node, pos } of found.reverse()) {
    const text = toComark({ type: "doc", content: [node.toJSON()] });
    tr.replaceWith(
      pos,
      pos + node.nodeSize,
      type.create(null, text ? state.schema.text(text) : null),
    );
  }
  // the caret at the end of what's now Comark
  const end = tr.mapping.slice(steps).map(last.pos + last.node.nodeSize, -1);
  tr.setSelection(Selection.near(tr.doc.resolve(end - 1), -1));
  return true;
};

// code within bold or a link, as Markdown has it; a mark over code is otherwise dropped
const CodeMark = Code.extend({
    excludes: "",
    addKeyboardShortcuts() {
      return { ...this.parent?.(), "Mod-`": () => this.editor.commands.toggleCode() };
    },
  }),
  // text the editor can't hold otherwise, e.g. a callout, as fromComark keeps it: typed in as code is
  Comark = CodeBlock.extend({
    name: "comark",
    addAttributes: () => ({}),
    parseHTML: () => [{ tag: "pre[data-comark]", preserveWhitespace: "full" }],
    renderHTML() {
      return ["pre", { ...this.options.HTMLAttributes, "data-comark": "" }, 0];
    },
    // the code block's are its own
    addCommands: () => ({}),
    addInputRules: () => [],
    addProseMirrorPlugins: () => [],
    addKeyboardShortcuts() {
      return {
        ...this.parent?.(),
        // the code block's own
        "Mod-Alt-c": () => false,
        "Mod-Alt-m": () => this.editor.commands.command(asComark),
      };
    },
  }).configure({
    HTMLAttributes: {
      spellcheck: "false",
      class: `${richClass.pre} border border-dashed border-fl-control text-fl-muted`,
    },
  }),
  // code blocks coloured in their language, and Comark as Markdown, as a Code is
  Paint = Extension.create({
    name: "paint",
    addProseMirrorPlugins: () => [
      new Plugin({
        view: (opened) => {
          let painted: (() => void)[] = [],
            frame = 0;
          const repaint = (view: EditorView) => {
            painted.forEach((clear) => clear());
            painted = [];
            view.state.doc.descendants((node, pos) => {
              const lang =
                node.type.name === "comark"
                  ? "md"
                  : node.type.name === "codeBlock"
                    ? node.attrs.language
                    : undefined;
              if (!lang) return node.type.name !== "codeBlock";
              // the code, not its language's picker beside it
              const at = view.nodeDOM(pos) as HTMLElement,
                walker = document.createTreeWalker(
                  at.matches("pre") ? at : at.querySelector("pre")!,
                  NodeFilter.SHOW_TEXT,
                ),
                text = walker.nextNode() as Text | null;
              if (text) painted.push(paint(text, text.data, { lang }).clear);
              return false;
            });
          };
          frame = requestAnimationFrame(() => repaint(opened));
          return {
            // once a frame, after the text's drawn
            update: (view) => {
              cancelAnimationFrame(frame);
              frame = requestAnimationFrame(() => repaint(view));
            },
            destroy: () => {
              cancelAnimationFrame(frame);
              painted.forEach((clear) => clear());
            },
          };
        },
      }),
    ],
  }),
  // a text's front matter, which isn't shown, but is written back
  Frontmatter = Extension.create({
    name: "frontmatter",
    addGlobalAttributes: () => [
      { types: ["doc"], attributes: { frontmatter: { default: null, rendered: false } } },
    ],
  });

// a mark Markdown has no syntax of its own for, written in Comark's or as its HTML tag, toggled
// with its shortcut if it has one
const tagMark = (
  name: string,
  tag: string,
  options: {
    attrs?: Record<string, string>;
    excludes?: string;
    shortcut?: string;
    // its syntax, as it's typed, e.g. ==this==
    typed?: RegExp;
  } = {},
) =>
  Mark.create({
    name,
    excludes: options.excludes,
    parseHTML: () => [{ tag }],
    renderHTML: () => [tag, options.attrs ?? {}, 0],
    addInputRules() {
      return options.typed ? [markInputRule({ find: options.typed, type: this.type })] : [];
    },
    addKeyboardShortcuts() {
      return options.shortcut
        ? { [options.shortcut]: () => this.editor.commands.toggleMark(name) }
        : {};
    },
  });

const Kbd = tagMark("kbd", "kbd", { attrs: { class: richClass.kbd } }),
  Highlight = tagMark("highlight", "mark", {
    attrs: { class: richClass.mark },
    shortcut: "Mod-Shift-h",
    typed: /(?:^|\s)(==(?!\s)([^=]+?)(?<!\s)==)$/,
  }),
  // one or the other, as text can't be both; a word each, not after another ~, which is ~~strike~~
  Subscript = tagMark("subscript", "sub", {
    excludes: "superscript",
    shortcut: "Mod-,",
    typed: /(?<!~)(~([^~\s]+)~)$/,
  }),
  Superscript = tagMark("superscript", "sup", {
    excludes: "subscript",
    shortcut: "Mod-.",
    typed: /(?<!\^)(\^([^^\s]+)\^)$/,
  }),
  // every mark off what's selected, as a toolbar's clear formatting does
  ClearMarks = Extension.create({
    name: "clearMarks",
    addKeyboardShortcuts() {
      return { "Mod-\\": () => this.editor.commands.unsetAllMarks() };
    },
  }),
  // the block around the caret, then the one around that, up to the outermost
  SelectParent = Extension.create({
    name: "selectParent",
    addKeyboardShortcuts() {
      return { Escape: () => this.editor.commands.selectParentNode() };
    },
  });

// plain text pasted is read as Comark, and what's copied is written as it, as Markdown is
// pasted and copied from elsewhere; not within code, which is kept as it is
const MarkdownClipboard = (components: EditorComponents) =>
  Extension.create({
    name: "markdownClipboard",
    addProseMirrorPlugins: () => [
      new Plugin({
        props: {
          clipboardTextSerializer: (slice, view) => {
            const { $from, $to } = view.state.selection,
              plain = () => slice.content.textBetween(0, slice.content.size, "\n\n");
            if ($from.parent.type.spec.code && $from.sameParent($to)) return plain();
            const content = slice.content.toJSON() ?? [],
              blocks = slice.content.firstChild?.isInline
                ? [{ type: "paragraph", content }]
                : content;
            return toComark({ type: "doc", content: blocks }) || plain();
          },
          handlePaste: (view, event) => {
            const data = event.clipboardData,
              text = data?.getData("text/plain");
            // formatted text, e.g. from a page or this editor, is read as it's formatted
            if (!text || data!.types.includes("text/html") || data!.files.length) return false;
            if (view.state.selection.$from.parent.type.spec.code) return false;
            void fromComark(text, components).then((json) => {
              const { content } = view.state.schema.nodeFromJSON(json);
              view.dispatch(
                view.state.tr.replaceSelection(Slice.maxOpen(content)).scrollIntoView(),
              );
            });
            return true;
          },
        },
      }),
    ],
  });

// a column's alignment, as Markdown writes it in the line under its heading
function align(this: { parent?: (() => Record<string, unknown>) | null }) {
  return {
    ...this.parent?.(),
    align: {
      default: null,
      parseHTML: (el: HTMLElement) => el.style.textAlign || null,
      renderHTML: (attrs: Record<string, any>) =>
        attrs.align ? { style: `text-align: ${attrs.align}` } : {},
    },
  };
}

// each :shortcode:'s emoji, as Comark reads them; loaded with the first editor
let emojiOf: ((name: string) => string | undefined) | undefined;
const loadEmoji = async () => {
  if (emojiOf) return;
  const { markdownItEmoji } = await import("comark/plugins/emoji");
  // its rule is the only way to its list: run on just the shortcode, it says what it's for
  let rule: any;
  markdownItEmoji({
    inline: { ruler: { before: (_: string, __: string, found: unknown) => (rule = found) } },
  } as any);
  emojiOf = (name) => {
    const token: { content?: string } = {},
      src = `:${name}:`;
    rule({ src, pos: 0, posMax: src.length, push: () => token }, false);
    return token.content;
  };
};

// :smile: typed is 😄
const Emoji = Extension.create({
  name: "emoji",
  onCreate: () => void loadEmoji(),
  addInputRules: () => [
    new InputRule({
      find: /:([\w+-]+):$/,
      handler: ({ state, range, match }) => {
        const emoji = emojiOf?.(match[1]);
        if (!emoji) return null;
        state.tr.insertText(emoji, range.from, range.to);
        return undefined;
      },
    }),
  ],
});

// a column's line, and a cell's fill while its row or column is selected
const editedCell = `${richClass.column} [&.selectedCell]:bg-fl-selected`,
  tableFrame = [
    richClass.block,
    "overflow-x-auto",
    surfaceClass({ table: true }),
    richClass.tableEdge,
  ]
    .flat(9)
    .filter(Boolean)
    .join(" ");

const base: Extensions = [
  StarterKit.configure({
    paragraph: { HTMLAttributes: { class: richClass.p } },
    heading: { levels: [1, 2, 3], HTMLAttributes: { class: richClass.heading } },
    bulletList: { HTMLAttributes: { class: richClass.ul } },
    orderedList: { HTMLAttributes: { class: richClass.ol } },
    listItem: { HTMLAttributes: { class: richClass.li } },
    blockquote: { HTMLAttributes: { class: richClass.blockquote } },
    // drawn with its language's picker, below
    codeBlock: false,
    horizontalRule: { HTMLAttributes: { class: richClass.hr } },
    dropcursor: { color: "var(--fl-accent-legible)", width: 2 },
    // Comark has no underline, and the code and link are below
    underline: false,
    code: false,
    link: false,
  }),
  CodeMark,
  Kbd,
  Highlight,
  Subscript,
  Superscript,
  ClearMarks,
  SelectParent,
  Comark,
  Paint,
  TaskList.configure({ HTMLAttributes: { class: richClass.tasks } }),
  TaskItem.extend({
    // its checkbox drawn as a Checkbox's, in line with its first line of text
    addNodeView() {
      const parent = this.parent!()!;
      return (props) => {
        const view = parent(props),
          label = (view.dom as HTMLElement).querySelector("label")!,
          ticks = document.createElement("span"),
          dispose = render(() => <Ticks />, ticks);
        label.className = richClass.checkbox;
        label.querySelector("input")!.className = boxClass();
        // beside the box, as its peers
        label.append(...ticks.childNodes);
        return {
          ...view,
          destroy: () => {
            view.destroy?.();
            dispose();
          },
        };
      };
    },
  }).configure({ nested: true, HTMLAttributes: { class: richClass.task } }),
  TableRow,
  // a cell holds a line, as a Markdown table's do; lines between columns show where to type
  TableHeader.extend({ content: "paragraph", addAttributes: align }).configure({
    HTMLAttributes: { class: `${richClass.td} ${richClass.th} ${editedCell}` },
  }),
  TableCell.extend({ content: "paragraph", addAttributes: align }).configure({
    HTMLAttributes: { class: `${richClass.td} ${editedCell}` },
  }),
  Emoji,
  Frontmatter,
  // its address and title alone, as the rest is up to whatever draws it
  Link.extend({
    addAttributes: () => ({ href: { default: null }, title: { default: null } }),
    renderHTML(props) {
      return this.parent!({
        ...props,
        HTMLAttributes: { ...props.HTMLAttributes, class: linkClass },
      });
    },
  }).configure({ openOnClick: false, defaultProtocol: "https", HTMLAttributes: {} }),
  Image.extend({
    addAttributes: () => ({
      src: { default: null },
      alt: { default: null },
      title: { default: null },
    }),
  }).configure({
    HTMLAttributes: { class: richClass.img },
  }),
];

// names that are the editor's own, so a component can't take them
const reserved = new Set(
  "doc text paragraph heading bulletList orderedList listItem blockquote codeBlock horizontalRule hardBreak image comark taskList taskItem table tableRow tableHeader tableCell kbd highlight subscript superscript".split(
    " ",
  ),
);

// a component as a node: its props are the node's attributes, copied and pasted as data-*
const componentNode = (name: string, component: EditorComponent, view: NodeViewRenderer) => {
  if (reserved.has(name))
    throw new Error(`RichEditor: "${name}" is taken, so rename the component`);
  const inline = component.kind === "inline",
    container = component.kind === "container";
  return Node.create({
    name,
    group: inline ? "inline" : "block",
    inline,
    atom: !container,
    content: container ? "block+" : "",
    defining: container,
    draggable: !container,
    addAttributes: () =>
      Object.fromEntries(
        Object.entries(component.props ?? {}).map(([key, prop]) => [
          key,
          {
            default: "default" in prop ? (prop.default ?? null) : null,
            // on the clipboard, a string as it is, and anything else as JSON
            parseHTML: (el: HTMLElement) => {
              const written = el.getAttribute(`data-${key}`);
              if (written === null) return null;
              const as = (value: unknown) => read({ [key]: prop }, { [key]: value }),
                plain = as(written);
              if (!plain.lost) return plain.value[key];
              try {
                return as(JSON.parse(written)).value[key];
              } catch {
                return null;
              }
            },
            renderHTML: (attrs: Record<string, unknown>) =>
              attrs[key] === null
                ? {}
                : {
                    [`data-${key}`]:
                      typeof attrs[key] === "string" ? attrs[key] : JSON.stringify(attrs[key]),
                  },
          },
        ]),
      ),
    parseHTML: () => [{ tag: `[data-component="${name}"]` }],
    renderHTML: ({ HTMLAttributes }) => {
      const tag = inline ? "span" : "div",
        attrs = { ...HTMLAttributes, "data-component": name };
      return container ? [tag, attrs, 0] : [tag, attrs];
    },
    addNodeView: () => view,
  });
};

// draws a component with Solid, within owner, so it has the contexts the editor has
const drawComponent =
  (component: EditorComponent, owner: Owner | null): NodeViewRenderer =>
  ({ node }) => {
    const Drawn = component.component,
      [attrs, setAttrs] = createSignal<Record<string, any>>(node.attrs),
      tag = component.kind === "inline" ? "span" : "div",
      dom = document.createElement(tag),
      // what's in a container, edited by ProseMirror wherever the component puts its children
      contentDOM = component.kind === "container" ? document.createElement("div") : undefined;
    // a container's own parts aren't text to type in
    const seal = () => {
      for (let el: HTMLElement | null = contentDOM!; el && el !== dom; el = el.parentElement)
        for (const beside of el.parentElement?.children ?? [])
          if (beside !== el && beside instanceof HTMLElement) beside.contentEditable = "false";
    };
    if (component.kind !== "inline") dom.className = richClass.block;
    if (!contentDOM) {
      dom.contentEditable = "false";
      dom.role = "img";
    }
    const dispose = runWithOwner(owner, () =>
      render(() => {
        createEffect(attrs, (now) => {
          if (contentDOM) return seal();
          // named, as what's drawn is inert, so a click selects it rather than using it
          dom.ariaLabel = [component.label, ...Object.values(now).filter(Boolean)].join(", ");
        });
        return contentDOM ? (
          <Drawn {...attrs()}>{contentDOM}</Drawn>
        ) : component.kind === "inline" ? (
          <span inert>
            <Drawn {...attrs()} />
          </span>
        ) : (
          <div inert>
            <Drawn {...attrs()} />
          </div>
        );
      }, dom),
    );
    return {
      dom,
      contentDOM,
      update: (next) => {
        if (next.type !== node.type) return false;
        setAttrs(next.attrs);
        return true;
      },
      // only its content's changes are edits
      ignoreMutation: (mutation) =>
        mutation.type !== "selection" && !contentDOM?.contains(mutation.target),
      destroy: dispose,
    };
  };

// the languages a code block's picker offers, each coloured as a Code is
const languages = Object.entries({
  bash: "Bash",
  c: "C",
  cpp: "C++",
  cs: "C#",
  css: "CSS",
  csv: "CSV",
  dart: "Dart",
  diff: "Diff",
  docker: "Dockerfile",
  go: "Go",
  graphql: "GraphQL",
  html: "HTML",
  http: "HTTP",
  ini: "INI",
  java: "Java",
  js: "JavaScript",
  json: "JSON",
  jsx: "JSX",
  kotlin: "Kotlin",
  lua: "Lua",
  make: "Makefile",
  md: "Markdown",
  php: "PHP",
  powershell: "PowerShell",
  py: "Python",
  rb: "Ruby",
  rs: "Rust",
  scss: "SCSS",
  sql: "SQL",
  svelte: "Svelte",
  swift: "Swift",
  toml: "TOML",
  ts: "TypeScript",
  tsx: "TSX",
  vue: "Vue",
  xml: "XML",
  yaml: "YAML",
}).map(([value, label]) => ({ value, label }));

// a code block, with a picker for its language in its corner, which it's coloured in
const drawCodeBlock =
  (owner: Owner | null, given: Record<string, string>): NodeViewRenderer =>
  ({ node, editor, getPos, HTMLAttributes }) => {
    const dom = document.createElement("div"),
      pre = document.createElement("pre"),
      code = document.createElement("code"),
      corner = document.createElement("div"),
      [language, setLanguage] = createSignal<string>(node.attrs.language ?? "");
    // the gap above is the wrapper's, as the code is always first in it
    dom.className = `relative ${richClass.block}`;
    for (const [name, value] of Object.entries(mergeAttributes(given, HTMLAttributes)))
      pre.setAttribute(name, value);
    pre.append(code);
    corner.contentEditable = "false";
    corner.className = "absolute top-1.5 right-1.5";
    dom.append(pre, corner);
    const dispose = runWithOwner(owner, () =>
      render(() => {
        const words = useLocale(),
          // one written that isn't offered, e.g. typescript, is kept as it is
          options = () => [
            { value: "", label: words.plainText },
            ...languages,
            ...(language() && !languages.some((one) => one.value === language())
              ? [{ value: language(), label: language() }]
              : []),
          ];
        return (
          <Select
            label={words.language}
            hideLabel
            disabled={!editor.isEditable}
            value={language()}
            setValue={(value) =>
              editor
                .chain()
                .command(({ tr }) => {
                  tr.setNodeAttribute(getPos()!, "language", value || null);
                  return true;
                })
                .run()
            }
            options={options()}
            trigger={(chosen) => (
              <span class="flex items-center h-6 px-2 rounded-md font-sans text-xs text-fl-subtle group-hover:text-fl-fg group-hover:bg-fl-hover">
                {chosen?.label}
              </span>
            )}
          />
        );
      }, corner),
    );
    return {
      dom,
      contentDOM: code,
      update: (next) => {
        if (next.type !== node.type) return false;
        setLanguage(next.attrs.language ?? "");
        return true;
      },
      // the picker's own events and changes aren't the text's
      stopEvent: (event) => corner.contains(event.target as globalThis.Node),
      ignoreMutation: (mutation) =>
        mutation.type !== "selection" && !code.contains(mutation.target),
      destroy: dispose,
    };
  };

// a row's or column's handle on the table's edge, at the hovered cell or else the caret's, as
// any drag handle is: dragged, or moved with its arrow keys; clicked or right-clicked, it selects
// it and opens its menu, of its own options. a cell's right-click menu has both's, and the table's
function TableHandles(props: {
  editor: Editor;
  getPos: () => number | undefined;
  dom: HTMLElement;
  frame: HTMLElement;
  rows: HTMLElement;
  layer: HTMLElement;
  // tells the view whether a drag is its own, so the text doesn't take it as a drop
  own: (active: () => boolean) => void;
}) {
  const words = useLocale(),
    rowMenu = createMenu(),
    colMenu = createMenu(),
    // where each handle is, by its row or column
    [row, setRow] = createSignal<{ at: number; x: number; y: number }>(),
    [col, setCol] = createSignal<{ at: number; x: number; y: number }>(),
    // whether the right-clicked cell is in the heading's row, which stays first
    [inHeading, setInHeading] = createSignal(false);
  let $row!: HTMLElement,
    $col!: HTMLElement,
    // a move by an arrow key keeps focus on its handle
    byKey = false;
  const trs = () => [...props.rows.children] as HTMLElement[],
    heads = () => [...(trs()[0]?.children ?? [])] as HTMLElement[],
    open = () => [$row, $col].some((el) => el.getAttribute("aria-expanded") === "true"),
    from = () => props.dom.getBoundingClientRect(),
    // the table, and where it starts, for its commands
    found = () => {
      const pos = props.getPos(),
        table = pos === undefined ? null : props.editor.state.doc.nodeAt(pos);
      return table && { pos: pos!, map: TableMap.get(table) };
    },
    cellAt = (at: number) => {
      const table = found();
      return table && table.pos + 1 + table.map.map[at];
    };

  // the handles beside a row and a column; the heading's row is always first, so it has none
  const showAt = (at?: number, column?: number) => {
    const tr = at === undefined ? undefined : trs()[at],
      head = column === undefined ? undefined : heads()[column]?.getBoundingClientRect(),
      box = from(),
      frame = props.frame.getBoundingClientRect(),
      line = tr?.getBoundingClientRect(),
      middle = head && head.left + head.width / 2;
    setRow(
      line && at! > 0
        ? { at: at!, x: frame.left - box.left, y: line.top - box.top + line.height / 2 }
        : undefined,
    );
    setCol(
      middle !== undefined && middle > frame.left && middle < frame.right
        ? { at: column!, x: middle - box.left, y: frame.top - box.top }
        : undefined,
    );
  };
  // the caret's cell, if it's in this table
  const caret = () => {
    const table = found();
    if (!table) return;
    const { selection } = props.editor.state;
    let cell: number | undefined;
    if (selection instanceof CellSelection) cell = selection.$headCell.pos;
    else
      for (let depth = selection.$head.depth; depth > 2; depth--)
        if (selection.$head.node(depth).type.spec.tableRole?.includes("cell")) {
          if (selection.$head.before(depth - 2) === table.pos) cell = selection.$head.before(depth);
          break;
        }
    if (cell === undefined) return;
    const { top, left } = table.map.findCell(cell - table.pos - 1);
    return { at: top, column: left };
  };
  // where they rest once the pointer's gone: at the caret, or hidden; kept while one's used
  const settle = () => {
    if (dragging() || open() || props.layer.contains(document.activeElement)) return;
    const at = props.editor.isFocused && props.editor.isEditable ? caret() : undefined;
    showAt(at?.at, at?.column);
  };

  // the whole row or column, which the menu's commands, and moving it, act on
  const select = (across: boolean, at: number) => {
    const table = found();
    if (!table) return false;
    const { map } = table,
      [anchor, head] = across
        ? [cellAt(at * map.width)!, cellAt(at * map.width + map.width - 1)!]
        : [cellAt(at)!, cellAt((map.height - 1) * map.width + at)!],
      { state, dispatch } = props.editor.view;
    dispatch(state.tr.setSelection(CellSelection.create(state.doc, anchor, head)));
    return true;
  };
  // the table's commands find it from the selection; the caret's left in the one moved
  const move = (across: boolean) => (from: number, to: number) => {
    if (!select(across, from)) return;
    const view = props.editor.view;
    (across ? moveTableRow : moveTableColumn)({ from, to, select: false })(
      view.state,
      view.dispatch,
    );
    const table = found();
    if (table) {
      const cell = cellAt(across ? to * table.map.width : to)!;
      view.dispatch(view.state.tr.setSelection(Selection.near(view.state.doc.resolve(cell + 1))));
    }
    if (byKey)
      requestAnimationFrame(() => (across ? showAt(to, col()?.at) : showAt(row()?.at, to)));
    else view.focus();
  };
  // rows under the heading's, which stays first
  const rows = createReorder({ count: () => trs().length, items: trs, first: 1, move: move(true) }),
    cols = createReorder({
      count: () => heads().length,
      items: heads,
      axis: "x",
      move: move(false),
    }),
    dragging = () => rows.active() || cols.active(),
    reorder = () => (rows.active() ? rows : cols);
  props.own(dragging);

  const onMove = (event: PointerEvent) => {
    if (dragging() || open() || !props.editor.isEditable) return;
    const cell = (event.target as Element).closest("td, th");
    if (!cell || !props.rows.contains(cell)) return;
    const tr = cell.parentElement!;
    showAt(trs().indexOf(tr as HTMLElement), [...tr.children].indexOf(cell));
  };
  // a drag's over the whole table, and nowhere else: kept from the editor, whose drop cursor
  // would show, and from anything else that takes drops
  const ours =
      (handler: (event: DragEvent & { currentTarget: HTMLElement }) => void) =>
      (event: DragEvent & { currentTarget: HTMLElement }) => {
        if (!dragging()) return;
        event.stopPropagation();
        handler(event);
      },
    elsewhere = (event: DragEvent) => {
      if (!dragging() || props.dom.contains(event.target as globalThis.Node)) return;
      event.stopPropagation();
      reorder().away();
    },
    listeners = {
      pointermove: onMove,
      pointerleave: settle,
      dragenter: ours((event) => reorder().area.onDragEnter(event)),
      dragover: ours((event) => reorder().area.onDragOver(event)),
      dragleave: ours((event) => reorder().area.onDragLeave(event)),
      drop: ours((event) => reorder().area.onDrop(event)),
    } as Record<string, (event: any) => void>,
    // the handles follow the caret, and their rows and columns as the text changes
    onSelection = () => {
      if (!props.dom.matches(":hover")) settle();
    },
    onChange = () => {
      if (!dragging()) showAt(row()?.at, col()?.at);
    },
    // once focus has gone from a handle, e.g. by tab
    onFocusOut = () => requestAnimationFrame(settle);
  for (const [name, listener] of Object.entries(listeners))
    props.dom.addEventListener(name, listener);
  for (const name of ["dragenter", "dragover", "drop"])
    document.addEventListener(name, elsewhere as EventListener, true);
  props.frame.addEventListener("scroll", settle);
  props.layer.addEventListener("focusout", onFocusOut);
  props.editor.on("selectionUpdate", onSelection);
  // focus is given a frame after the caret's placed; once it's gone, e.g. to a handle, it's settled
  props.editor.on("focus", onSelection);
  props.editor.on("blur", onFocusOut);
  props.editor.on("update", onChange);
  onCleanup(() => {
    for (const [name, listener] of Object.entries(listeners))
      props.dom.removeEventListener(name, listener);
    for (const name of ["dragenter", "dragover", "drop"])
      document.removeEventListener(name, elsewhere as EventListener, true);
    props.frame.removeEventListener("scroll", settle);
    props.layer.removeEventListener("focusout", onFocusOut);
    props.editor.off("selectionUpdate", onSelection);
    props.editor.off("focus", onSelection);
    props.editor.off("blur", onFocusOut);
    props.editor.off("update", onChange);
  });

  // a column's cells, as one picture for the pointer, as a row's is its own
  let $picture: HTMLElement | undefined;
  const picture = (at: number) => {
    const table = document.createElement("table"),
      body = document.createElement("tbody");
    table.className = richClass.table;
    for (const tr of trs()) {
      const line = document.createElement("tr");
      line.append(tr.children[at].cloneNode(true));
      body.append(line);
    }
    table.append(body);
    $picture = document.createElement("div");
    $picture.className = `fixed top-0 -left-[200vw] ${surfaceClass({ table: true })
      .flat(9)
      .filter(Boolean)
      .join(" ")}`;
    $picture.style.width = `${heads()[at].getBoundingClientRect().width}px`;
    $picture.append(table);
    document.body.append($picture);
    return $picture;
  };
  const onDragStart = (across: boolean) => (event: DragEvent) => {
    const at = (across ? row() : col())?.at;
    if (at === undefined) return event.preventDefault();
    if (across) rows.start(event, at, trs()[at]);
    else cols.start(event, at, picture(at));
    // the browser has its picture once this returns
    requestAnimationFrame(() => ($picture = void $picture?.remove()));
  };
  const onDragEnd = () => {
    rows.end();
    cols.end();
    settle();
  };

  // the dragged one dimmed, as a TableEditor's row is, and the line where it'd be dropped
  const marks = createMemo(() => {
    const reorder =
      rows.dragging() !== undefined ? rows : cols.dragging() !== undefined ? cols : undefined;
    if (!reorder) return;
    const across = reorder === rows,
      items = across ? trs() : heads(),
      box = from(),
      frame = props.frame.getBoundingClientRect(),
      dragged = items[reorder.dragging()!].getBoundingClientRect(),
      gap = reorder.gap(),
      edge =
        gap === undefined
          ? undefined
          : gap < items.length
            ? items[gap].getBoundingClientRect()[across ? "top" : "left"]
            : items.at(-1)!.getBoundingClientRect()[across ? "bottom" : "right"];
    return across
      ? {
          across,
          dim: { left: 0, right: 0, top: dragged.top - box.top, height: dragged.height },
          line: edge === undefined ? undefined : { left: 0, right: 0, top: edge - box.top },
        }
      : {
          across,
          dim: {
            top: frame.top - box.top,
            height: frame.height,
            left: dragged.left - box.left,
            width: dragged.width,
          },
          line:
            edge === undefined
              ? undefined
              : { top: frame.top - box.top, height: frame.height, left: edge - box.left },
        };
  });
  const px = (rect: Record<string, number | undefined>) =>
    Object.fromEntries(Object.entries(rect).map(([key, value]) => [key, `${value}px`]));

  const handle = (
    across: boolean,
    menu: ReturnType<typeof createMenu>,
    at: () => { at: number; x: number; y: number } | undefined,
  ) => (
    <button
      {...menu.trigger}
      ref={(el) => {
        menu.trigger.ref(el);
        if (across) $row = el;
        else $col = el;
      }}
      draggable="true"
      // the heading's row is row 0, so the first under it is 1, as a TableEditor's first is
      aria-label={across ? words.moveRow(at()?.at ?? 0) : words.moveColumn((at()?.at ?? 0) + 1)}
      aria-keyshortcuts={across ? "ArrowUp ArrowDown" : "ArrowLeft ArrowRight"}
      style={{ ...menu.anchor, left: `${at()?.x ?? 0}px`, top: `${at()?.y ?? 0}px` }}
      // on the table's edge, so raised over its line
      class={[
        gripClass,
        "absolute -translate-1/2 border border-fl-border bg-fl-raised shadow-xs aria-expanded:text-fl-fg",
        across ? "w-4 h-6" : "w-6 h-4",
        !at() && "invisible",
      ]}
      onDragStart={onDragStart(across)}
      onDragEnd={onDragEnd}
      onKeyDown={(event) => {
        const by = (across ? steps : stepsAcross)[event.key],
          now = at();
        // its menu opens from any other, as a menu's does
        if (!by || !now) return menu.trigger.onKeyDown(event);
        event.preventDefault();
        event.stopPropagation();
        byKey = true;
        (across ? rows : cols).step(now.at, now.at + by);
        byKey = false;
      }}
      // a drag doesn't click, so this opens its menu only when it's clicked
      onClick={() => at() && select(across, at()!.at)}
      // right-clicked, or by the context menu key, it opens the same menu
      onContextMenu={(event) => {
        event.preventDefault();
        if (!at() || open()) return;
        select(across, at()!.at);
        menu.show(undefined, !!pointerAt(event));
      }}
    >
      <Grip axis={across ? "y" : "x"} />
    </button>
  );
  const run = (command: (chain: ReturnType<Editor["chain"]>) => ReturnType<Editor["chain"]>) =>
    command(props.editor.chain().focus()).run();
  // a column's alignment, as Markdown has it, of the selected columns or the caret's: each of
  // its cells has it, and its heading's is what's shown
  const [state, setState] = createSignal(props.editor.state, { equals: false }),
    onTransaction = () => setState(props.editor.state),
    aligned = () => {
      const now = state();
      if (!isInTable(now)) return null;
      const { map, table, left } = selectedRect(now);
      return table.nodeAt(map.map[left])?.attrs.align ?? null;
    },
    // pressed again, it's back to Markdown's default
    alignTo = (align: "left" | "center" | "right") =>
      run((chain) =>
        chain.command(({ tr, state }) => {
          const { map, tableStart, left, right } = selectedRect(state),
            value = aligned() === align ? null : align;
          for (let row = 0; row < map.height; row++)
            for (let col = left; col < right; col++)
              tr.setNodeAttribute(tableStart + map.map[row * map.width + col], "align", value);
          return true;
        }),
      );
  props.editor.on("transaction", onTransaction);
  onCleanup(() => props.editor.off("transaction", onTransaction));
  // the items of each menu, and of a cell's right-click menu, which has both
  const rowItems = (heading: () => boolean) => (
      <>
        <Button disabled={heading()} onClick={() => run((chain) => chain.addRowBefore())}>
          {words.rowAbove}
        </Button>
        <Button onClick={() => run((chain) => chain.addRowAfter())}>{words.rowBelow}</Button>
        <Button disabled={heading()} onClick={() => run((chain) => chain.deleteRow())}>
          {words.deleteRow}
        </Button>
      </>
    ),
    colItems = () => (
      <>
        <Button onClick={() => run((chain) => chain.addColumnBefore())}>
          {words.columnBefore}
        </Button>
        <Button onClick={() => run((chain) => chain.addColumnAfter())}>{words.columnAfter}</Button>
        <Button onClick={() => run((chain) => chain.deleteColumn())}>{words.deleteColumn}</Button>
        <Separator />
        <Button pressed={aligned() === "left"} onClick={() => alignTo("left")}>
          {words.alignLeft}
        </Button>
        <Button pressed={aligned() === "center"} onClick={() => alignTo("center")}>
          {words.alignCenter}
        </Button>
        <Button pressed={aligned() === "right"} onClick={() => alignTo("right")}>
          {words.alignRight}
        </Button>
      </>
    ),
    deleteItem = () => (
      <Button variant="danger" onClick={() => run((chain) => chain.deleteTable())}>
        {words.deleteTable}
      </Button>
    );

  // a right-click on a cell puts the caret in it, unless it's selected, and opens the menu there
  const CellMenu = () => {
    const openAt = useContextMenu(),
      onContextMenu = (event: MouseEvent) => {
        const cell = (event.target as Element).closest("td, th");
        if (!cell || !props.rows.contains(cell) || !props.editor.isEditable) return;
        const view = props.editor.view,
          pos = view.posAtDOM(cell, 0),
          { selection } = view.state;
        let selected = false;
        if (selection instanceof CellSelection)
          selection.forEachCell((_, at) => (selected ||= at <= pos && pos <= at + 2));
        if (!selected)
          view.dispatch(view.state.tr.setSelection(Selection.near(view.state.doc.resolve(pos))));
        setInHeading(cell.parentElement === trs()[0]);
        openAt(event);
      };
    props.rows.addEventListener("contextmenu", onContextMenu);
    onCleanup(() => props.rows.removeEventListener("contextmenu", onContextMenu));
    return null;
  };

  return (
    <>
      <Show when={marks()}>
        {(shown) => (
          <>
            <div
              aria-hidden="true"
              style={px(shown().dim)}
              class="absolute pointer-events-none bg-fl-surface/40"
            />
            <Show when={shown().line}>
              {(line) => (
                <div
                  aria-hidden="true"
                  style={px(line())}
                  class={[
                    "absolute pointer-events-none bg-fl-accent",
                    shown().across ? "h-0.5 -translate-y-1/2" : "w-0.5 -translate-x-1/2",
                  ]}
                />
              )}
            </Show>
          </>
        )}
      </Show>
      {handle(true, rowMenu, row)}
      {handle(false, colMenu, col)}
      {/* a handle's are its row's or column's alone; the table's are a cell's */}
      <rowMenu.List label={words.row}>{rowItems(() => false)}</rowMenu.List>
      <colMenu.List label={words.column}>{colItems()}</colMenu.List>
      <ContextMenu>
        <CellMenu />
        <ContextMenuItems label={words.table}>
          {rowItems(inHeading)}
          <Separator />
          {colItems()}
          <Separator />
          {deleteItem()}
        </ContextMenuItems>
      </ContextMenu>
    </>
  );
}

// a table in its frame, with handles for its rows and columns beside it
const drawTable =
  (owner: Owner | null, given: Record<string, string>): NodeViewRenderer =>
  ({ node, editor, getPos, HTMLAttributes }) => {
    const dom = document.createElement("div"),
      frame = document.createElement("div"),
      table = document.createElement("table"),
      rows = document.createElement("tbody"),
      layer = document.createElement("div");
    let dragging = () => false;
    dom.className = `relative ${richClass.block}`;
    frame.className = tableFrame.replace(richClass.block, "");
    for (const [name, value] of Object.entries(mergeAttributes(given, HTMLAttributes)))
      table.setAttribute(name, value);
    layer.contentEditable = "false";
    table.append(rows);
    frame.append(table);
    dom.append(frame, layer);
    const dispose = runWithOwner(owner, () =>
      render(
        () => (
          <TableHandles
            editor={editor}
            getPos={getPos}
            dom={dom}
            frame={frame}
            rows={rows}
            layer={layer}
            own={(active) => (dragging = active)}
          />
        ),
        layer,
      ),
    );
    return {
      dom,
      contentDOM: rows,
      update: (next) => next.type === node.type,
      // the handles' and their menus' own events, and a row's or column's drag, aren't the text's
      stopEvent: (event) =>
        layer.contains(event.target as globalThis.Node)
        || (event.type.startsWith("drag") || event.type === "drop" ? dragging() : false),
      ignoreMutation: (mutation) =>
        mutation.type !== "selection" && !rows.contains(mutation.target),
      destroy: dispose,
    };
  };

const extensions = (components: EditorComponents, owner: Owner | null): Extensions => [
  ...base,
  Table.extend({
    renderHTML(props) {
      return ["div", { class: tableFrame }, this.parent!(props)];
    },
    addNodeView() {
      return drawTable(owner, this.options.HTMLAttributes);
    },
    // drawn with handles for its rows and columns, rather than its column-resizing view
  }).configure({ View: null, HTMLAttributes: { class: richClass.table } }),
  CodeBlock.extend({
    addNodeView() {
      return drawCodeBlock(owner, this.options.HTMLAttributes);
    },
  }).configure({
    HTMLAttributes: { spellcheck: "false", class: `${richClass.pre} bg-fl-fg/6` },
  }),
  ...Object.entries(components).map(([name, component]) =>
    componentNode(name, component, drawComponent(component, owner)),
  ),
  MarkdownClipboard(components),
];

export { asComark, extensions, type EditorComponent, type EditorComponents };
