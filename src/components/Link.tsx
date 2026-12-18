import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { relative } from "../router";
import { linkClass } from "../styles";
import type { Class } from "../types";

// a link in text; one that leaves the site opens where the browser chooses, as any link does
export default function Link(
  props: ParentProps<{
    /** Words that say where it goes. */
    children?: JSX.Element;
    /** Where it goes. */
    href: string;
    /** Recommended for position only. */
    class?: Class;
  }>,
) {
  return (
    <a href={relative(props.href)} data-bone="text" class={[linkClass, props.class]}>
      {props.children}
    </a>
  );
}
