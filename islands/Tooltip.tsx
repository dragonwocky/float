import { For, Show, type ParentProps } from "solid-js";

import type { Class } from "../types";
import Kbd from "./Kbd";
import { surfaceClass } from "./Surface";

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

// the polyfill, only where interestfor is missing
if (!("interestForElement" in HTMLButtonElement.prototype))
  // @ts-expect-error -- untyped, and only imported for what it does
  void import("interestfor");

// for the trigger: once one tooltip is open, moving to the next is instant; as variables,
// which the polyfill reads, and :is(), so browsers without :interest-source keep the rule
const interestTrigger = [
  "[--interest-delay-start:0.4s] [--interest-delay-end:0.1s]",
  "[interest-delay:var(--interest-delay-start)_var(--interest-delay-end)]",
  "[:root:has(:is(:interest-source,.interest-source))_&]:[--interest-delay-start:0s]",
];

// opens on hover, focus or long-press of the <button> or <a> whose interestfor is this id
export default function Tooltip(
  props: ParentProps<{
    id: string;
    // none is placed by its class
    side?: "bottom" | "right" | "none";
    shortcut?: string[];
    class?: Class;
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
        surfaceClass({ overlay: true }),
        "open:flex items-center gap-2 px-2 py-1 text-xs font-medium text-sp-fg",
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
