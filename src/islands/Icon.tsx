import type { ParentProps } from "solid-js";

import { textTones } from "../styles";
import type { Class } from "../types";

// sized to its text and a line tall, so it centres on the first line beside it, and inline
// on the line it's in
export default function Icon(
  props: ParentProps<{ label?: string; tone?: keyof typeof textTones; class?: Class }>,
) {
  return (
    <span
      data-bone
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
      class={[
        "inline-flex shrink-0 items-center justify-center h-lh align-top [&>svg]:size-[1.15em]",
        props.tone && textTones[props.tone],
        props.class,
      ]}
    >
      {props.children}
    </span>
  );
}
