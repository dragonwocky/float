import { dynamic, type JSX } from "@solidjs/web";
import { createMemo, For, Loading, untrack, useContext } from "solid-js";

import { named, parse, readProps, textOf, type Tree } from "../comark";
import type { EditorComponents } from "../rich";
import { relative } from "../router";
import { linkClass, richClass, surfaceClass, tableClass } from "../styles";
import type { Class, Tone } from "../types";
import { boxClass, Ticks } from "./Checkbox";
import Code from "./Code";
import InFrame from "./InFrame";
import Kbd from "./Kbd";
import Notice from "./Notice";
import ScrollArea from "./ScrollArea";

// GitHub's alerts, e.g. > [!NOTE]
const alerts: Record<string, Tone> = {
  note: "info",
  tip: "success",
  important: "info",
  warning: "warning",
  caution: "danger",
};

// the tags that are drawn, each with its class and the attributes it keeps. any other is left out,
// but for what's in it, as the text could be anyone's
const tags: Record<string, { class?: string; attrs?: string[] }> = {
    p: { class: richClass.p },
    ...Object.fromEntries(
      [1, 2, 3, 4, 5, 6].map((level) => [`h${level}`, { class: richClass.heading, attrs: ["id"] }]),
    ),
    ul: { class: richClass.ul },
    ol: { class: richClass.ol, attrs: ["start"] },
    li: { class: richClass.li },
    blockquote: { class: richClass.blockquote },
    hr: { class: richClass.hr },
    img: { class: richClass.img, attrs: ["src", "alt", "title", "width", "height"] },
    div: { class: richClass.block },
    details: { class: richClass.p, attrs: ["open"] },
    summary: { class: "cursor-pointer font-medium [text-box:normal]" },
    thead: { class: tableClass.header },
    tbody: { class: "[&>tr:not(:last-child)>*]:border-b" },
    th: { class: `${richClass.td} ${richClass.column} ${tableClass.heading}` },
    td: { class: `${richClass.td} ${richClass.column}` },
    abbr: { attrs: ["title"] },
    mark: { class: richClass.mark },
    ...Object.fromEntries(
      "strong em del code br s u b i sub sup small q cite ins span tr dl dt dd figure figcaption"
        .split(" ")
        .map((tag) => [tag, {}]),
    ),
  },
  // what's in these isn't text
  hidden = new Set(["script", "style", "template", "noscript", "iframe", "object", "svg", "math"]);

// text written in Comark, Markdown with components, as a RichEditor draws it. it isn't trusted:
// HTML is kept to tags and attributes that only format text
export default function Markdown(props: {
  /** The text. Only the blocks that change are drawn again, so it can sit beside an editor. */
  value: string;
  /** Your own, as on RichEditor. One that isn't here is drawn as its content. */
  components?: EditorComponents;
  /** For size and position, e.g. `max-w-prose`. */
  class?: Class;
}) {
  const framed = useContext(InFrame) === "content";
  let shown: Tree[] = [];
  const blocks = createMemo(async () => {
    const { nodes } = await parse(props.value, true),
      // the ones that haven't changed stay as they're drawn, e.g. as it's typed beside
      left = new Map(shown.map((node) => [JSON.stringify(node), node]));
    return (shown = nodes.map((node) => {
      const key = JSON.stringify(node),
        same = left.get(key);
      left.delete(key);
      return same ?? node;
    }));
  });
  return (
    <div class={[richClass.text, framed && "p-4", props.class]}>
      {/* a Code among its text is drawn with its own frame */}
      <InFrame value={false}>
        <Loading>
          <For each={blocks()}>{(node) => draw(node, untrack(() => props.components) ?? {})}</For>
        </Loading>
      </InFrame>
    </div>
  );
}

const draw = (node: Tree, components: EditorComponents): JSX.Element => {
  if (typeof node === "string") return node;
  const [tag, attrs, ...children] = node,
    inside = () => children.map((child) => draw(child, components));
  if (tag === null || hidden.has(tag)) return null;

  const [, component] = named(components, tag) ?? [];
  if (component) {
    const Own = component.component,
      { values } = readProps(attrs, component.props),
      own = children.length ? <Own {...values}>{inside()}</Own> : <Own {...values} />;
    return component.kind === "inline" ? own : <div class={richClass.block}>{own}</div>;
  }

  switch (tag) {
    case "pre":
      return (
        <Code
          value={children.map(textOf).join("")}
          lang={attrs.language}
          name={attrs.filename}
          lineNumbers={false}
          class={richClass.block}
        />
      );
    case "a":
      return attrs.href ? (
        <a href={relative(attrs.href)} title={attrs.title} class={linkClass}>
          {inside()}
        </a>
      ) : (
        inside()
      );
    case "table":
      return (
        <div class={richClass.block}>
          <ScrollArea
            orientation="horizontal"
            class={[surfaceClass({ table: true }), richClass.tableEdge]}
          >
            <table class="w-full">{inside()}</table>
          </ScrollArea>
        </div>
      );
    // a task's, in place of its marker, as a Checkbox's
    case "input":
      return attrs.type === "checkbox" ? (
        <span class="relative inline-flex items-center h-lh -ml-6 mr-1.5 align-top">
          <input
            type="checkbox"
            disabled
            checked={attrs[":checked"] === "true"}
            class={boxClass()}
          />
          <Ticks />
        </span>
      ) : null;
    case "kbd":
      // a key alone, so a symbol's drawn as its icon
      return (
        <Kbd>
          {children.length === 1 && typeof children[0] === "string" ? children[0] : inside()}
        </Kbd>
      );
    case "blockquote":
      if (attrs.as in alerts)
        return (
          <Notice tone={alerts[attrs.as]} class={richClass.block}>
            {inside()}
          </Notice>
        );
  }

  if (!Object.hasOwn(tags, tag)) return inside();
  const El = dynamic(() => tag as "div"),
    known = tags[tag],
    align = /text-align:\s*(left|center|right)/.exec(attrs.style ?? "")?.[1],
    kept = Object.fromEntries(
      (known.attrs ?? []).filter((name) => name in attrs).map((name) => [name, attrs[name]]),
    );
  return (
    <El
      {...kept}
      style={align ? { "text-align": align as "left" } : undefined}
      class={[known.class, /task-list-item/.test(attrs.class) && "list-none"]}
    >
      {children.length ? inside() : undefined}
    </El>
  );
};
