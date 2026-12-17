import { render, type JSX } from "@solidjs/web";
import { Extension, Node, type Extensions, type NodeViewRenderer } from "@tiptap/core";
import Code from "@tiptap/extension-code";
import CodeBlock from "@tiptap/extension-code-block";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import StarterKit from "@tiptap/starter-kit";
import { createEffect, createSignal, runWithOwner, type Component, type Owner } from "solid-js";

import { linkClass, richClass } from "./styles";

// what a RichEditor's formatted text is made of: TipTap's schema, drawn as Float's text is, and an
// app's components

// one of a component's props, as its settings' field
type EditorProp = {
  label: string;
  hint?: string;
  // can be left empty
  optional?: boolean;
  // string if unset
  type?: "string" | "number" | "boolean";
  // a string's choices
  options?: { value: string; label: string }[];
  default?: string | number | boolean;
};

// a component of the app's own, written as ::name{props} in Comark
type EditorComponent = {
  // in the Insert and slash menus, e.g. Callout
  label: string;
  // under its label in those menus, e.g. A note set apart from the text
  description?: string;
  // beside its label in those menus, drawn in each, e.g. () => <InfoCircleIcon />
  icon?: () => JSX.Element;
  // a container's children are edited in place, a block has none, and inline sits in a line of text
  kind: "container" | "block" | "inline";
  props?: Record<string, EditorProp>;
  // draws it, given its props, and its children if it's a container
  component: Component<any>;
};

type EditorComponents = Record<string, EditorComponent>;

// code within bold or a link, as Markdown has it; a mark over code is otherwise dropped
const CodeMark = Code.extend({ excludes: "" }),
  // text the editor can't hold otherwise, e.g. a table, as fromComark keeps it: typed in as code is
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
      return { ...this.parent?.(), "Mod-Alt-c": () => false };
    },
  }).configure({
    HTMLAttributes: {
      spellcheck: "false",
      class: `${richClass.pre} border border-dashed border-fl-control text-fl-muted`,
    },
  }),
  // a text's front matter, which isn't shown, but is written back
  Frontmatter = Extension.create({
    name: "frontmatter",
    addGlobalAttributes: () => [
      { types: ["doc"], attributes: { frontmatter: { default: null, rendered: false } } },
    ],
  });

const base: Extensions = [
  StarterKit.configure({
    paragraph: { HTMLAttributes: { class: richClass.p } },
    heading: { levels: [1, 2, 3], HTMLAttributes: { class: richClass.heading } },
    bulletList: { HTMLAttributes: { class: richClass.ul } },
    orderedList: { HTMLAttributes: { class: richClass.ol } },
    listItem: { HTMLAttributes: { class: richClass.li } },
    blockquote: { HTMLAttributes: { class: richClass.blockquote } },
    codeBlock: {
      HTMLAttributes: { spellcheck: "false", class: `${richClass.pre} bg-fl-fg/6` },
    },
    horizontalRule: { HTMLAttributes: { class: richClass.hr } },
    dropcursor: { color: "var(--fl-accent-legible)", width: 2 },
    // Comark has no underline, and the code and link are below
    underline: false,
    code: false,
    link: false,
  }),
  CodeMark,
  Comark,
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
  "doc text paragraph heading bulletList orderedList listItem blockquote codeBlock horizontalRule hardBreak image comark".split(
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
            default: prop.default ?? null,
            parseHTML: (el: HTMLElement) => {
              const value = el.getAttribute(`data-${key}`);
              if (value === null) return null;
              return prop.type === "number"
                ? Number(value)
                : prop.type === "boolean"
                  ? value === "true"
                  : value;
            },
            renderHTML: (attrs: Record<string, unknown>) =>
              attrs[key] === null ? {} : { [`data-${key}`]: `${attrs[key]}` },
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

const extensions = (components: EditorComponents, owner: Owner | null): Extensions => [
  ...base,
  ...Object.entries(components).map(([name, component]) =>
    componentNode(name, component, drawComponent(component, owner)),
  ),
];

export { extensions, type EditorComponent, type EditorComponents, type EditorProp };
