import { Show } from "solid-js";

import { createReveal, MASK, RevealButton } from "../reveal";
import type { Class } from "../types";

// a value kept out of sight, e.g. an api key, read rather than edited: dots until it's revealed
// with its button. kept to a line, so revealing it moves nothing around it
export default function Secret(props: {
  /** What it is, naming its button, e.g. "Stripe key". */
  label: string;
  /** What it hides. */
  value: string;
  /**
   * Shown, e.g. by a button that reveals every one. Without `setRevealed`, it has no button of its
   * own; leave it undefined for its button to decide.
   */
  revealed?: boolean;
  /** Called when its button is pressed. */
  setRevealed?: (revealed: boolean) => void;
  /** For size and position. */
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
