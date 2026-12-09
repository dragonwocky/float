import { createEffect, createUniqueId, For } from "solid-js";

import { dangerEdge, indicatorClass, slide } from "../styles";
import type { Class } from "../types";
import Field from "./Field";

type SegmentedOption = { value: string; label: string; disabled?: boolean };

// one of two to four short options, as a row of buttons; native radios, so arrow keys move
// between them, as in Radios
export default function Segmented(props: {
  label: string;
  options: SegmentedOption[];
  value?: string;
  setValue?: (value: string) => void;
  // for a control whose purpose is clear from where it sits
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  // all of its options
  disabled?: boolean;
  // the name submitted with a form; unique, unless given
  name?: string;
  class?: Class;
}) {
  let $row: HTMLDivElement | undefined;
  const id = createUniqueId(),
    // as Tabs': each option's own, which the background follows
    anchor = (i: number) => `--segment-${id}-${i}`,
    chosen = () => props.options.findIndex((option) => option.value === props.value);
  createEffect(chosen, (i, prev) => slide($row, prev, i));
  return (
    <Field
      group
      label={props.label}
      hideLabel={props.hideLabel}
      hint={props.hint}
      error={props.error}
      disabled={props.disabled}
      class={props.class}
    >
      {(control) => (
        <div
          ref={(el) => ($row = el)}
          style={{ "--fl-indicator": anchor(chosen()) }}
          class={[
            "relative inline-flex gap-1 p-0.5 rounded-lg border",
            props.error ? dangerEdge : "border-fl-border",
            indicatorClass,
            chosen() < 0 && "before:hidden",
          ]}
        >
          <For each={props.options}>
            {(option, i) => (
              <label
                data-bone
                style={{ "anchor-name": anchor(i()) }}
                class={[
                  // positioned, so it's drawn over the background
                  "relative px-3 py-1 rounded-md text-sm/4 font-medium cursor-pointer",
                  "text-fl-muted not-has-disabled:hover:text-fl-fg has-checked:text-fl-fg",
                  "not-supports-[position-anchor:--a]:has-checked:bg-fl-selected",
                  "has-disabled:opacity-50 has-disabled:cursor-default",
                  // the radio's focus, shown around its button
                  "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-fl-accent",
                  // forced colours drop backgrounds; a transparent border is drawn in them
                  "border border-transparent not-has-checked:forced-colors:border-[Canvas]",
                ]}
              >
                <input
                  {...control}
                  type="radio"
                  name={props.name ?? id}
                  value={option.value}
                  checked={option.value === props.value}
                  disabled={option.disabled}
                  onChange={() => props.setValue?.(option.value)}
                  class="sr-only"
                />
                {option.label}
              </label>
            )}
          </For>
        </div>
      )}
    </Field>
  );
}

export { type SegmentedOption };
