import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// related things sit closer than the groups around them; across, gaps read smaller than
// the same space down, so Inline's are a step larger
const stack = {
    related: "gap-y-1.5",
    default: "gap-y-3",
    group: "gap-y-6",
    section: "gap-y-10",
  },
  inline = {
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
  };

type Gap = keyof typeof stack;
type Layout = ParentProps<{
  gap?: Gap;
  align?: keyof typeof aligns;
  // for size and position only
  class?: Class;
}>;

export default function Stack(props: Layout) {
  return (
    <div
      class={[
        "flex flex-col",
        stack[props.gap ?? "default"],
        props.align && aligns[props.align],
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}

// wraps onto more lines, spaced as a Stack of the same gap
function Inline(props: Layout & { justify?: "between" | "end" }) {
  const gap = () => props.gap ?? "default";
  return (
    <div
      class={[
        "flex flex-wrap",
        inline[gap()],
        stack[gap()],
        aligns[props.align ?? "center"],
        props.justify && { between: "justify-between", end: "justify-end" }[props.justify],
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}

export { Inline, type Gap };
