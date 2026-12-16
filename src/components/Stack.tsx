import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// related things sit closer than the groups around them; across, gaps read smaller than
// the same space down, so horizontal gaps are a step larger
const vertical = {
    related: "gap-y-1.5",
    default: "gap-y-3",
    group: "gap-y-6",
    section: "gap-y-10",
  },
  horizontal = {
    related: "gap-x-2",
    default: "gap-x-4",
    group: "gap-x-8",
    section: "gap-x-12",
  },
  aligns = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    baseline: "items-baseline",
    stretch: "items-stretch",
  },
  // full class names, so tailwind generates them; by the width of the nearest container
  below = {
    sm: "@max-sm:flex-col @max-sm:items-stretch",
    md: "@max-md:flex-col @max-md:items-stretch",
    lg: "@max-lg:flex-col @max-lg:items-stretch",
  };

type Gap = keyof typeof vertical;

// lays out its children down, or across, spaced by how closely they're related
export default function Stack(
  props: ParentProps<{
    orientation?: "vertical" | "horizontal";
    gap?: Gap;
    // across its orientation; horizontal stacks centre by default
    align?: keyof typeof aligns;
    // along a horizontal stack
    justify?: "between" | "end";
    // false keeps a horizontal stack on one line, shrinking what can shrink
    wrap?: boolean;
    // a horizontal stack runs down instead when its container is narrower than this; none keeps it across
    breakpoint?: "none" | keyof typeof below;
    // recommended for size and position only
    class?: Class;
  }>,
) {
  const gap = () => props.gap ?? "default";
  return (
    <div
      class={[
        "flex",
        vertical[gap()],
        props.orientation === "horizontal"
          ? [
              // wraps onto more lines, spaced down as a vertical stack of the same gap
              props.wrap === false ? "flex-nowrap" : "flex-wrap",
              horizontal[gap()],
              // Text at the end fills what's left of its row, so it wraps beside an icon rather than
              // below it; elsewhere it's as wide as its words, so what follows stays beside them
              "[&>p:last-child]:flex-1",
              aligns[props.align ?? "center"],
              props.justify && { between: "justify-between", end: "justify-end" }[props.justify],
              // side by side, its children share the row; stretched down when it runs down
              props.breakpoint
                && props.breakpoint !== "none" && ["*:grow", below[props.breakpoint]],
            ]
          : ["flex-col", props.align && aligns[props.align]],
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}

export { type Gap };
