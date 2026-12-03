import { dynamic } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// set closer to what they head than to what's before them; a page's h1 is placed by Title
const levels = {
  1: "font-display text-2xl",
  2: "mb-4 text-base",
  3: "mb-2.5 text-base text-sp-muted",
};

export default function Heading(
  props: ParentProps<{
    level: 1 | 2 | 3;
    // to link to it with a #hash
    id?: string;
    class?: Class;
  }>,
) {
  const H = dynamic(() => `h${props.level}` as const);
  return (
    <H
      id={props.id}
      // focused by Title after navigating, so screen readers start from it
      tabindex={props.level === 1 ? -1 : undefined}
      class={[
        "font-semibold text-balance wrap-anywhere outline-none",
        levels[props.level],
        props.class,
      ]}
    >
      <span data-bone="text">{props.children}</span>
    </H>
  );
}
