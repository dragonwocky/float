import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { pads, surfaceClass, tableClass } from "../styles";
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
        <div class={[surfaceClass({ ...kind(), pad: props.pad }), "text-sm", props.class]}>
          {props.children}
        </div>
      }
    >
      <div class={[surfaceClass(kind()), "text-sm", props.class]}>
        <SurfaceHeader actions={props.actions} class="pl-(--fl-inset)">
          <span class="flex flex-wrap items-baseline gap-x-3 min-w-0">
            <span class="font-medium">{props.title}</span>
            <span class="text-fl-muted">{props.description}</span>
          </span>
        </SurfaceHeader>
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

// a surface's header, ruled off, with what names it at its start and its actions at its end;
// a titled Surface's, and a Frame's tabs, so the two are drawn alike
function SurfaceHeader(
  props: ParentProps<{
    actions?: JSX.Element;
    // e.g. its start's padding, less for buttons that are padded themselves
    class?: Class;
  }>,
) {
  return (
    <div
      class={[
        "flex items-center justify-between gap-2 pr-2 rounded-t-[inherit]",
        tableClass.row,
        tableClass.header,
        props.class,
      ]}
    >
      {props.children}
      <Show when={props.actions}>
        <div class="flex items-center gap-1">{props.actions}</div>
      </Show>
    </div>
  );
}

// inside a surface, with corners concentric with its, e.g. an item of a menu
function SurfaceLayer(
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

export { SurfaceHeader, SurfaceLayer };
