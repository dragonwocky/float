import { dynamic, type JSX } from "@solidjs/web";
import { children, Show } from "solid-js";

import { buttonProps, type ButtonProps } from "./Button";

// a link, a button, or static when given neither href nor onClick
export default function Row(props: ButtonProps<{ icon?: JSX.Element; meta?: JSX.Element }>) {
  const Row = dynamic(() => ("href" in props ? "a" : "onClick" in props ? "button" : "div")),
    // drawn once, though read twice
    meta = children(() => props.meta),
    interactive = () => "href" in props || "onClick" in props;
  return (
    <li>
      <Row
        {...buttonProps(props)}
        class={[
          "flex flex-wrap items-center gap-x-3 gap-y-1.5 w-full min-h-11 px-4 py-2 text-sm text-left",
          // the list's corners, inside its border, so outlines follow them
          "in-[li:first-child]:rounded-t-(--sp-inner) in-[li:last-child]:rounded-b-(--sp-inner)",
          interactive()
            && "cursor-pointer transition hover:bg-sp-hover focus-visible:-outline-offset-2",
          props.class,
        ]}
      >
        <Show when={props.icon}>
          <span data-bone class="shrink-0 text-sp-muted [&>svg]:size-4">
            {props.icon}
          </span>
        </Show>
        {/* the meta moves under it once there's no room for both */}
        <span class="grow basis-32 min-w-0 truncate">
          <span data-bone="text">{props.children}</span>
        </span>
        <Show when={meta()}>
          <span class="max-w-full @xl:ml-auto flex flex-wrap @xl:justify-end items-center gap-2 text-xs text-sp-muted">
            {meta()}
          </span>
        </Show>
      </Row>
    </li>
  );
}
