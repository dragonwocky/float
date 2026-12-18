import type { JSX } from "@solidjs/web";
import { dynamic } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// with no margins: a Stack spaces them. a page's h1 is placed by Title
const levels = {
  1: "font-display font-bold text-3xl",
  // apart from 14px body text by its face, size and weight
  2: "font-display text-xl font-semibold",
  3: "text-lg font-semibold",
};

export default function Heading(
  props: ParentProps<{
    /** The heading, in sentence case. */
    children?: JSX.Element;
    /** `<h1>` to `<h3>`. A page's `<h1>` is given by Title, which places it. */
    level: 1 | 2 | 3;
    /** To link to it with a `#hash`, from this page or another. */
    id?: string;
    /** Recommended for position only: its size and weight are what keep headings consistent. */
    class?: Class;
  }>,
) {
  const H = dynamic(() => `h${props.level}` as const);
  return (
    <H
      id={props.id}
      // focused by Title after navigating, so screen readers start from it
      tabindex={props.level === 1 ? -1 : undefined}
      class={["text-balance wrap-anywhere outline-none", levels[props.level], props.class]}
    >
      <span data-bone="text">{props.children}</span>
    </H>
  );
}
