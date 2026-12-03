import type { ParentProps } from "solid-js";

// sized to its text, and as tall as a line of it, so it centres on the first line
export default function Icon(props: ParentProps<{ label?: string }>) {
  return (
    <span
      data-bone
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
      class="inline-flex shrink-0 items-center h-lh align-top [&>svg]:size-[1.15em]"
    >
      {props.children}
    </span>
  );
}
