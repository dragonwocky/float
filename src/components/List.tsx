import { dynamic, type JSX } from "@solidjs/web";
import { children, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import {
  bleedClass,
  buttonProps,
  type ButtonProps,
  emptyClass,
  emptyTextClass,
  surfaceClass,
  tableClass,
} from "../styles";
import type { Class } from "../types";
import ScrollArea from "./ScrollArea";
import Icon from "./Icon";

export default function List(props: ParentProps<{ class?: Class }>) {
  const rows = children(() => props.children).toArray;
  // too narrow for its rows, it scrolls sideways rather than squashing them
  return (
    <ScrollArea
      orientation="horizontal"
      class={[surfaceClass({ table: true }), bleedClass, props.class]}
    >
      <ul role="list" class={tableClass.rows}>
        <Show when={rows().length} fallback={<ListEmpty />}>
          {rows()}
        </Show>
      </ul>
    </ScrollArea>
  );
}

// in place of its rows when there are none, as a TableEmpty is
function ListEmpty(props: ParentProps) {
  const words = useLocale();
  return (
    <li class={emptyClass}>
      {props.children ?? <p class={emptyTextClass}>{words.nothingToShow}</p>}
    </li>
  );
}

// a row of it: a link, a button, or static when given neither href nor onClick
function ListRow(props: ButtonProps<{ icon?: JSX.Element; meta?: JSX.Element }>) {
  const El = dynamic(() => ("href" in props ? "a" : "onClick" in props ? "button" : "div")),
    // drawn once, though read twice
    meta = children(() => props.meta),
    interactive = () => "href" in props || "onClick" in props;
  return (
    <li>
      <El
        {...buttonProps(props)}
        class={[
          "flex items-center gap-3 w-full whitespace-nowrap py-2 text-sm text-left",
          tableClass.row,
          tableClass.inset,
          // the list's corners, inside its border, so outlines follow them
          "in-[li:first-child]:rounded-t-(--fl-inner) in-[li:last-child]:rounded-b-(--fl-inner)",
          interactive() && "cursor-pointer hover:bg-fl-hover focus-visible:-outline-offset-2",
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
    </li>
  );
}

export { ListEmpty, ListRow };
