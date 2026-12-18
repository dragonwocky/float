import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { textTones } from "../styles";
import type { Class } from "../types";

// a line tall, so it centres on the first line beside it; an svg or an image, e.g. a logo
export default function Icon(
  props: ParentProps<{
    /**
     * An `<svg>` icon, e.g. from `@solar-icons/solid-v2`, or an `<img>`, e.g. a logo, sized alike.
     */
    children?: JSX.Element;
    /**
     * What the icon means, for an icon that isn't explained by text beside it. Unset, it's decorative.
     */
    label?: string;
    /**
     * Its colour, as Text's tones, info, success and warning; without one, it's the colour of the text
     * around it.
     */
    tone?: keyof typeof textTones;
    /** Recommended for position only. */
    class?: Class;
  }>,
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
