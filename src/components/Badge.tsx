import { Show, type ParentProps } from "solid-js";

import type { Class } from "../types";
import Dot, { type Tone } from "./Dot";

export default function Badge(props: ParentProps<{ tone?: Tone; class?: Class }>) {
  return (
    <span
      data-bone
      class={[
        "inline-flex items-center gap-1.5 min-h-5 px-2 rounded-full border border-fl-border",
        "text-xs font-medium text-fl-muted whitespace-nowrap",
        props.class,
      ]}
    >
      <Show when={props.tone}>{(tone) => <Dot tone={tone()} />}</Show>
      {props.children}
    </span>
  );
}
