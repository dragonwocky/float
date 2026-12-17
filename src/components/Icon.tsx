import type { ParentProps } from "solid-js";

import { textTones } from "../styles";
import type { Class } from "../types";

// a line tall, so it centres on the first line beside it; an svg or an image, e.g. a logo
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
        "inline-flex shrink-0 items-center justify-center h-lh align-top [&>svg]:size-[1.15em] [&>img]:size-[1.15em]",
        props.tone && textTones[props.tone],
        props.class,
      ]}
    >
      {props.children}
    </span>
  );
}
