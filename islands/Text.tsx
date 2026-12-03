import type { ParentProps } from "solid-js";

import type { Class } from "../types";

const tones = {
  muted: "text-sp-muted",
  subtle: "text-sp-subtle",
  accent: "text-sp-accent",
  success: "text-sp-success",
  warning: "text-sp-warning",
  danger: "text-sp-danger",
};

// a paragraph: inline runs use <strong>, <code>, <small> and Link
export default function Text(
  props: ParentProps<{
    tone?: keyof typeof tones;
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
        props.tone && tones[props.tone],
        props.class,
      ]}
    >
      <span data-bone="text">{props.children}</span>
    </p>
  );
}
