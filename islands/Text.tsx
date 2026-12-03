import type { ParentProps } from "solid-js";

import { textTones } from "../styles";
import type { Class } from "../types";

// a paragraph: inline runs use <strong>, <code>, <small> and Link
export default function Text(
  props: ParentProps<{
    tone?: keyof typeof textTones;
    // for metadata, not content
    size?: "small";
    class?: Class;
  }>,
) {
  return (
    <p
      class={[
        "max-w-prose text-pretty wrap-break-word",
        props.size === "small" ? "text-xs" : "text-sm",
        props.tone && textTones[props.tone],
        props.class,
      ]}
    >
      <span data-bone="text">{props.children}</span>
    </p>
  );
}
