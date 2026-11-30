import type { JSX } from "@solidjs/web";
import { For, Show, type ParentProps } from "solid-js";

import Kbd from "./Kbd";

declare module "@solidjs/web" {
  namespace JSX {
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface ButtonHTMLAttributes<T> {
      interestfor?: string;
    }
    // oxlint-disable-next-line no-unused-vars -- merging needs the original type parameter
    interface AnchorHTMLAttributes<T> {
      interestfor?: string;
    }
  }
}

// for the trigger: once one tooltip is open, moving to the next is instant
const interestTrigger =
  "[interest-delay:0.4s_0.1s] [:root:has(:interest-source)_&]:[interest-delay-start:0s]";

// opens on hover, focus or long-press of the <button> or <a> whose interestfor is this id
export default function Tooltip(
  props: ParentProps<{
    id: string;
    // none is placed by its class
    side?: "bottom" | "right" | "none";
    shortcut?: string[];
    class?: JSX.ElementAttributes<HTMLElement>["class"];
  }>,
) {
  return (
    <div
      popover="hint"
      id={props.id}
      class={[
        // the trigger is the implicit anchor
        // the margin keeps it from the window's edges
        "inset-auto m-2 w-max whitespace-nowrap open:animate-fade-in",
        {
          bottom: "mt-1.5 open:[position-area:block-end] open:[position-try-fallbacks:flip-block]",
          right: "ml-5 open:[position-area:inline-end] open:[position-try-fallbacks:flip-inline]",
          none: "",
        }[props.side ?? "bottom"],
        // open: only, so closed popovers keep the browser's display: none, and aren't
        // positioned again each time the page's layout changes
        props.shortcut && "pr-1",
        "open:flex items-center gap-2 px-2 py-1 rounded-md border border-sp-border bg-sp-raised",
        "text-xs font-medium text-sp-fg shadow-xs dark:shadow-md",
        props.class,
      ]}
    >
      {props.children}
      <Show when={props.shortcut}>
        {(keys) => (
          <span class="flex gap-0.5">
            <For each={keys()}>{(key) => <Kbd>{key}</Kbd>}</For>
          </span>
        )}
      </Show>
    </div>
  );
}

export { interestTrigger };
