import type { JSX } from "@solidjs/web";
import { Show, type ParentProps } from "solid-js";

import StatusDot, { type Tone } from "./StatusDot";

export default function Badge(
  props: ParentProps<{ tone?: Tone; class?: JSX.ElementAttributes<HTMLElement>["class"] }>,
) {
  return (
    <span
      class={[
        "inline-flex items-center gap-1.5 h-5 px-2 rounded-full border border-sp-border",
        "text-xs font-medium text-sp-muted whitespace-nowrap",
        props.class,
      ]}
    >
      <Show when={props.tone}>{(tone) => <StatusDot tone={tone()} />}</Show>
      {props.children}
    </span>
  );
}
