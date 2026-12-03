import type { ParentProps } from "solid-js";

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
  }>,
) {
  return (
    <p
      class={[
        "max-w-prose text-pretty wrap-break-word",
        props.size === "small" ? "text-xs" : "text-sm",
        props.tone && tones[props.tone],
      ]}
    >
      <span data-bone="text">{props.children}</span>
    </p>
  );
}
