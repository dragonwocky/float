import { dynamic, type JSX } from "@solidjs/web";
import { children, Show, useContext, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import { buttonProps, type ButtonProps, emptyClass, emptyTextClass, tableClass } from "../styles";
import type { Class } from "../types";
import Icon from "./Icon";
import { useTableFrame } from "./InFrame";
import InListEditor from "./InListEditor";
import ScrollArea from "./ScrollArea";

export default function List(
  props: ParentProps<{
    /** ListRows, or a ListEmpty saying why there are none. */
    children?: JSX.Element;
    /** For size and position. */
    class?: Class;
  }>,
) {
  const frame = useTableFrame(),
    rows = children(() => props.children).toArray;
  // too narrow for its rows, it scrolls sideways rather than squashing them
  return (
    <ScrollArea orientation="horizontal" class={[frame.surface, frame.bleed, props.class]}>
      <ul role="list" class={tableClass.rows}>
        <Show when={rows().length} fallback={<ListEmpty />}>
          {rows()}
        </Show>
      </ul>
    </ScrollArea>
  );
}

// in place of its rows when there are none, as a TableEmpty is
function ListEmpty(props: {
  /**
   * Why it's empty.
   * @default "Nothing to show."
   */
  children?: JSX.Element;
}) {
  const words = useLocale();
  return (
    <li class={emptyClass}>
      {props.children ?? <p class={emptyTextClass}>{words.nothingToShow}</p>}
    </li>
  );
}

// a row of it: a link, a button, or static when given neither href nor onClick
function ListRow(
  props: ButtonProps<{
    /** Its text. */
    children?: JSX.Element;
    /** Before its text, e.g. a Solar icon. */
    icon?: JSX.Element;
    /** After its text, e.g. a Badge or a date. */
    meta?: JSX.Element;
    /**
     * Runs its text onto more lines when it doesn't fit, with its `meta` kept whole beside it,
     * rather than scrolling the List sideways, e.g. for names on a phone.
     * @default false
     */
    wrap?: boolean;
  }>,
) {
  const nested = useContext(InListEditor),
    Item = dynamic(() => (nested ? "div" : "li")),
    El = dynamic(() => ("href" in props ? "a" : "onClick" in props ? "button" : "div")),
    // drawn once, though read twice
    meta = children(() => props.meta),
    interactive = () => "href" in props || "onClick" in props;
  return (
    // a list is as wide as its widest row, which contained, a wrapping one has no say in
    <Item
      data-wrap={props.wrap ? "" : undefined}
      class={["grow min-w-0", props.wrap && "contain-inline-size"]}
    >
      <El
        {...buttonProps(props)}
        data-interactive={interactive() ? "" : undefined}
        class={[
          "flex gap-3 w-full text-sm text-left",
          // a line's text is trimmed to its capitals, so several need more room around them.
          // wrapped, its icon and meta are on its first line, as far from the top as in any row
          props.wrap ? "items-start py-3" : "items-center py-2 whitespace-nowrap",
          tableClass.row,
          tableClass.inset,
          // the list's corners, inside its border, so outlines follow them
          "in-[li:first-child]:rounded-t-(--fl-inner) in-[li:last-child]:rounded-b-(--fl-inner)",
          interactive() && "cursor-pointer focus-visible:-outline-offset-2",
          // in a ListEditor, its li is hovered, handle and all
          interactive() && !nested && "hover:bg-fl-hover",
          props.class,
        ]}
      >
        <Show when={props.icon}>
          <Icon tone="muted">{props.icon}</Icon>
        </Show>
        <span
          class={[
            "grow",
            // its first line is centred in a line's height, as an Icon is, where it's trimmed to its
            // capitals; untrimmed, its line is already that tall
            props.wrap &&
              "min-w-0 wrap-anywhere supports-[text-box:trim-both_cap_alphabetic]:py-[calc((--spacing(5)-1cap)/2)]",
          ]}
        >
          <span data-bone="text">{props.children}</span>
        </span>
        <Show when={meta()}>
          <span
            class={[
              "ml-auto flex items-center gap-2 text-xs text-fl-muted",
              // a line of its text tall, as an Icon is, so a Badge is centred on its first line
              props.wrap && "shrink-0 h-5 whitespace-nowrap",
            ]}
          >
            {meta()}
          </span>
        </Show>
      </El>
    </Item>
  );
}

export { ListEmpty, ListRow };
