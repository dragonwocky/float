import type { ParentProps } from "solid-js";

import { pads, surfaceClass } from "../styles";
import type { Class } from "../types";

export default function Surface(
  props: ParentProps<{
    overlay?: boolean;
    pad?: keyof typeof pads;
    // for size and position only
    class?: Class;
  }>,
) {
  return <div class={[surfaceClass(props), "text-sm", props.class]}>{props.children}</div>;
}

// inside a surface, with corners concentric with its, e.g. an item of a menu
function Inner(
  props: ParentProps<{
    // drawn as chosen, e.g. the option that's picked
    selected?: boolean;
    class?: Class;
  }>,
) {
  return (
    <div
      class={["rounded-(--sp-inner) px-3 py-2", props.selected && "bg-sp-selected", props.class]}
    >
      {props.children}
    </div>
  );
}

export { Inner };
