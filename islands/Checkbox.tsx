import Check from "@lucide/solid/icons/check";
import { Show } from "solid-js";

import type { Class } from "../types";

// a native checkbox, restyled, with its label beside it, which toggles it too; the icon only
// draws the tick
export default function Checkbox(props: {
  label: string;
  // for a checkbox whose purpose is clear from where it sits, e.g. selecting a table row
  hideLabel?: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  class?: Class;
}) {
  return (
    <label
      data-untrimmed
      class={["inline-flex items-start gap-2 text-sm cursor-pointer", props.class]}
    >
      {/* a line tall, so it centres on the first line of its untrimmed label */}
      <span class="relative flex items-center h-lh">
        <input
          type="checkbox"
          data-bone
          name={props.name}
          checked={props.checked}
          onChange={(event) => props.onChange(event.currentTarget.checked)}
          class={[
            "peer appearance-none shrink-0 size-4 m-0 rounded-sm border border-sp-border bg-sp-raised cursor-pointer",
            "transition hover:border-sp-subtle checked:border-sp-accent/60 checked:bg-sp-accent/25",
          ]}
        />
        <Check
          aria-hidden="true"
          stroke-width={3}
          class="pointer-events-none absolute inset-0 m-auto size-3 text-sp-fg opacity-0 transition peer-checked:opacity-100"
        />
      </span>
      <Show when={!props.hideLabel} fallback={<span class="sr-only">{props.label}</span>}>
        <span data-bone="text">{props.label}</span>
      </Show>
    </label>
  );
}
