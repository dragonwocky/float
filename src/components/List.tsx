import { dynamic, type JSX } from "@solidjs/web";
import { children, Show, type ParentProps } from "solid-js";

import { bleedClass, buttonProps, type ButtonProps, surfaceClass, tableClass } from "../styles";
import type { Class } from "../types";
import ScrollArea from "./ScrollArea";

export default function List(props: ParentProps<{ class?: Class }>) {
  // too narrow for its rows, it scrolls sideways rather than squashing them
  return (
    <ScrollArea
      orientation="horizontal"
      class={[surfaceClass({ table: true }), bleedClass, props.class]}
    >
      <ul role="list" class={tableClass.rows}>
        {props.children}
      </ul>
    </ScrollArea>
  );
}

// stands in for its rows when there are none
function ListEmpty(props: ParentProps) {
  return <li class={tableClass.empty}>{props.children}</li>;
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
          <span data-bone class="shrink-0 text-fl-muted [&>svg]:size-4">
            {props.icon}
          </span>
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
