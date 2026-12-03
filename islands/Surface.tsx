import type { ParentProps } from "solid-js";

import type { Class } from "../types";

const pads = {
  none: "[--sp-pad:0px]",
  tight: "p-1 [--sp-pad:--spacing(1)]",
  normal: "p-4 [--sp-pad:--spacing(4)]",
  loose: "p-6 [--sp-pad:--spacing(6)]",
};

// a card on the page, or an overlay above it. children round their corners with
// rounded-(--sp-inner), so they're concentric with it
const surfaceClass = (props: { overlay?: boolean; pad?: keyof typeof pads }) => [
  "surface rounded-lg bg-sp-raised [--sp-radius:var(--radius-lg)]",
  "[--sp-inner:max(0px,calc(var(--sp-radius)-var(--sp-pad)-var(--sp-edge)))]",
  pads[props.pad ?? "none"],
  // a border on the page, or a ring with a shadow above it, never both
  props.overlay
    ? "ring ring-sp-border shadow-xs dark:shadow-md [--sp-edge:0px]"
    : [
        "border border-sp-border [--sp-edge:1px]",
        // a card in a card is just its contents
        "in-[.surface]:border-transparent in-[.surface]:bg-transparent",
      ],
];

export default function Surface(
  props: ParentProps<{
    overlay?: boolean;
    pad?: keyof typeof pads;
    // for size and position only
    class?: Class;
  }>,
) {
  return <div class={[surfaceClass(props), props.class]}>{props.children}</div>;
}

export { surfaceClass };
