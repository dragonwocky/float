import type { ParentProps } from "solid-js";

// sized to its text, and as tall as its capitals, which UI text is trimmed to, so it
// centres on the first line; inline, its baseline is the svg's overflowing bottom, so it's
// lowered by that overflow to sit on the text's baseline, centred on its capitals
export default function Icon(props: ParentProps<{ label?: string }>) {
  return (
    <span
      data-bone
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
      class="inline-flex shrink-0 items-center justify-center h-[1cap] align-[calc((1cap-1.15em)/2)] [&>svg]:size-[1.15em]"
    >
      {props.children}
    </span>
  );
}
