import { useContext } from "solid-js";

import type { Class } from "../types";
import { InMenuList } from "./InMenu";

// a line across, between groups of things, e.g. of a Menu's items, where it runs edge to edge;
// up and down, between a row of them
export default function Separator(props: {
  /** For spacing, e.g. `my-4`. */
  class?: Class;
}) {
  const item = useContext(InMenuList),
    across = () => item?.orientation === "horizontal";
  return (
    <hr
      aria-orientation={across() ? "vertical" : undefined}
      class={[
        "border-fl-border",
        item
          && (across()
            ? "self-stretch h-auto mx-1.5 -my-(--fl-list-pad) border-t-0 border-l"
            : "my-1.5 -mx-(--fl-list-pad)"),
        props.class,
      ]}
    />
  );
}
