import type { ParentProps } from "solid-js";

import { relative } from "../router";
import { linkClass } from "../styles";
import type { Class } from "../types";

// a link in text; one that leaves the site opens where the browser chooses, as any link does
export default function Link(props: ParentProps<{ href: string; class?: Class }>) {
  return (
    <a href={relative(props.href)} data-bone="text" class={[linkClass, props.class]}>
      {props.children}
    </a>
  );
}
