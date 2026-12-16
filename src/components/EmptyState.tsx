import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import type { Class } from "../types";

// what's shown where there's nothing yet, e.g. a page with no projects: an icon, what's missing,
// why, and what to do about it, centred in the space it fills
export default function EmptyState(
  props: ParentProps<{
    // what's missing, e.g. "No projects yet"
    title: string;
    // a lucide icon, drawn in a tile above the title
    icon?: JSX.Element;
    // what to do about it, e.g. a Button that creates the first
    actions?: JSX.Element;
    class?: Class;
  }>,
) {
  return (
    <div
      class={[
        "flex flex-col items-center justify-center gap-4 px-6 py-12 text-center",
        props.class,
      ]}
    >
      <Show when={props.icon}>
        <span
          data-bone
          aria-hidden="true"
          class="flex items-center justify-center size-12 rounded-lg bg-fl-selected text-fl-muted [&>svg]:size-6"
        >
          {props.icon}
        </span>
      </Show>
      <div class="flex flex-col items-center gap-1.5 max-w-sm">
        <p class="text-base font-semibold text-balance">
          <span data-bone="text">{props.title}</span>
        </p>
        <Show when={props.children}>
          <div class="text-sm text-fl-muted text-pretty">{props.children}</div>
        </Show>
      </div>
      <Show when={props.actions}>
        <div class="flex flex-wrap items-center justify-center gap-2 mt-2">{props.actions}</div>
      </Show>
    </div>
  );
}
