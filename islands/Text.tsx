import type { ParentProps } from "solid-js";

import { textTones } from "../styles";
import type { Class } from "../types";

// a paragraph: inline runs use <strong>, <code>, <small> and Link
export default function Text(
  props: ParentProps<{
    tone?: keyof typeof textTones;
    // small for metadata, not content; large for what a page is for, under its title
    size?: "small" | "large";
    class?: Class;
  }>,
) {
  return (
    <p
      class={[
        "max-w-prose text-pretty wrap-break-word",
        { small: "text-xs", large: "text-base" }[props.size!] ?? "text-sm",
        props.tone && textTones[props.tone],
        props.class,
      ]}
    >
      <span data-bone="text">{props.children}</span>
    </p>
  );
}
