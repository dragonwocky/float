import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import { pads, surfaceClass, tableClass } from "../styles";
import type { Class } from "../types";

export default function Surface(
  props: ParentProps<{
    /**
     * `overlay`: above the page, as a dialog, menu or tooltip is. `inverse`: in the other colour
     * scheme, e.g. dark on a light page, with everything in it drawn to match.
     */
    variant?: "overlay" | "inverse";
    /**
     * Its padding, which the inner radius is worked out from.
     * @default "none"
     */
    pad?: keyof typeof pads;
    /**
     * A header above what's in it, ruled off, e.g. to frame a demo; `pad` then pads what's below
     * it.
     */
    title?: string;
    /** A muted note beside the `title`. */
    description?: JSX.Element;
    /** At the end of the `title`'s header, e.g. small Buttons for what's in it. */
    actions?: JSX.Element;
    /** For size and position only. */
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
    /** What's in it. */
    children?: JSX.Element;
    /** Drawn as chosen. */
    selected?: boolean;
    /** On it. */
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
