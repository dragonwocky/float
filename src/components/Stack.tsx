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
    stretch: "items-stretch",
  };

type Gap = keyof typeof vertical;

// lays out its children down, or across, spaced by how closely they're related
export default function Stack(
  props: ParentProps<{
    /**
     * Down or across.
     * @default "vertical"
     */
    orientation?: "vertical" | "horizontal";
    /**
     * How closely what's in it is related.
     * @default "default"
     */
    gap?: Gap;
    /** Alignment across it. A horizontal stack's is `center` unless set. */
    align?: keyof typeof aligns;
    /** Horizontal only: pushes things apart, or to the end. */
    justify?: "between" | "end";
    /**
     * Horizontal only: `false` keeps it on one line, shrinking what can shrink, e.g. a table cell's
     * details.
     * @default true
     */
    wrap?: boolean;
    /**
     * Horizontal only: runs down instead, its children stretched, when its container is narrower
     * than 24rem; without it, it stays across. For side-by-side fields or cards that shouldn't sit
     * side by side when squeezed. Containers are Page, Dialog and anything with `@container`.
     */
    responsive?: boolean;
    /** Recommended for size and position only. */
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
              props.responsive && "*:grow @max-sm:flex-col @max-sm:items-stretch",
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
