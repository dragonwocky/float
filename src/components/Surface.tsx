import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { pads, surfaceClass } from "../styles";
import type { Class } from "../types";

export default function Surface(
  props: ParentProps<{
    // above the page, as a menu is; or in the other colour scheme, e.g. dark on a light page
    variant?: "overlay" | "inverse";
    pad?: keyof typeof pads;
    // a header above what's in it, ruled off, with a note beside it
    title?: string;
    description?: JSX.Element;
    // at the header's end, e.g. small Buttons for what's in it
    actions?: JSX.Element;
    // for size and position only
    class?: Class;
  }>,
) {
  const kind = () => ({
    overlay: props.variant === "overlay",
    inverse: props.variant === "inverse",
  });
  return (
    <Show
      when={props.title}
      fallback={
        <div class={[surfaceClass(kind()), pads[props.pad ?? "none"], "text-sm", props.class]}>
          {props.children}
        </div>
      }
    >
      <div class={[surfaceClass(kind()), "text-sm", props.class]}>
        <div class="flex flex-wrap items-baseline gap-x-3 px-6 py-4 border-b border-fl-border">
          <span class="font-medium">{props.title}</span>
          <span class="text-fl-muted">{props.description}</span>
          <Show when={props.actions}>
            <span class="ml-auto flex items-center gap-2 h-lh">{props.actions}</span>
          </Show>
        </div>
        {/* padded below the header, with corners still concentric with the surface's */}
        <div
          class={[
            pads[props.pad ?? "none"],
            "[--fl-inner:max(0px,calc(var(--fl-radius)-var(--fl-pad)-var(--fl-edge)))]",
          ]}
        >
          {props.children}
        </div>
      </div>
    </Show>
  );
}

// inside a surface, with corners concentric with its, e.g. an item of a menu
function SurfaceInner(
  props: ParentProps<{
    // drawn as chosen, e.g. the option that's picked
    selected?: boolean;
    class?: Class;
  }>,
) {
  return (
    <div
      class={["rounded-(--fl-inner) px-3 py-2", props.selected && "bg-fl-selected", props.class]}
    >
      {props.children}
    </div>
  );
}

export { SurfaceInner };
