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
  }>,
) {
  const nested = useContext(InListEditor),
    Item = dynamic(() => (nested ? "div" : "li")),
    El = dynamic(() => ("href" in props ? "a" : "onClick" in props ? "button" : "div")),
    // drawn once, though read twice
    meta = children(() => props.meta),
    interactive = () => "href" in props || "onClick" in props;
  return (
    <Item class="grow min-w-0">
      <El
        {...buttonProps(props)}
        data-interactive={interactive() ? "" : undefined}
        class={[
          "flex items-center gap-3 w-full whitespace-nowrap py-2 text-sm text-left",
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
        <span class="grow">
          <span data-bone="text">{props.children}</span>
        </span>
        <Show when={meta()}>
          <span class="ml-auto flex items-center gap-2 text-xs text-fl-muted">{meta()}</span>
        </Show>
      </El>
    </Item>
  );
}

export { ListEmpty, ListRow };
