import { Show } from "solid-js";

import type { Class } from "../types";

const checkClass = "shrink-0 size-4 m-0 accent-sp-accent cursor-pointer";

// a native checkbox in the accent colour, with its label beside it, which toggles it too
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
      <span class="flex items-center h-lh">
        <input
          type="checkbox"
          data-bone
          name={props.name}
          checked={props.checked}
          onChange={(event) => props.onChange(event.currentTarget.checked)}
          class={checkClass}
        />
      </span>
      <Show when={!props.hideLabel} fallback={<span class="sr-only">{props.label}</span>}>
        <span data-bone="text">{props.label}</span>
      </Show>
    </label>
  );
}

export { checkClass };
