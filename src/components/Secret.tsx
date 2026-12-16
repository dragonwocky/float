import { Show } from "solid-js";

import { createReveal, MASK, RevealButton } from "../reveal";
import type { Class } from "../types";

// a value kept out of sight, e.g. an api key, read rather than edited: dots until it's revealed
// with its button. kept to a line, so revealing it moves nothing around it
export default function Secret(props: {
  // what it is, naming its button
  label: string;
  value: string;
  // shown, e.g. by a button that reveals every one; its own button sets it too
  revealed?: boolean;
  setRevealed?: (revealed: boolean) => void;
  // false leaves out its button, e.g. where a button reveals every one
  revealable?: boolean;
  class?: Class;
}) {
  const reveal = createReveal(props);
  return (
    <span class={["flex min-w-0 items-center justify-end gap-2", props.class]}>
      <span
        class={[
          "w-40 shrink-0 truncate text-right font-mono text-xs",
          !reveal.revealed() && "text-fl-muted",
        ]}
        title={reveal.revealed() ? props.value : undefined}
      >
        {reveal.revealed() ? props.value : MASK}
      </span>
      <Show when={reveal.toggles()}>
        <RevealButton label={props.label} revealed={reveal.revealed()} onClick={reveal.toggle} />
      </Show>
    </span>
  );
}
