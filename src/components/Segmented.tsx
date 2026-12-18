import { createEffect, createUniqueId, For } from "solid-js";

import FieldGroup from "../group";
import { dangerEdge, indicatorClass, slide } from "../styles";
import type { Class } from "../types";
import type { FieldProps } from "./Field";

type SegmentedOption = {
  /** What's picked. */
  value: string;
  /** What it's called. */
  label: string;
  /** Can't be picked. */
  disabled?: boolean;
};

// one of two to four short options, as a row of buttons; native radios, so arrow keys move
// between them, as in Radios
export default function Segmented(
  props: Omit<FieldProps, "optional"> & {
    /** `{ value, label, disabled? }`. */
    options: SegmentedOption[];
    /** The chosen option's value. */
    value?: string;
    /** Called when another is chosen. */
    setValue?: (value: string) => void;
    /** Disables every option, fading each to half. */
    disabled?: boolean;
    /** The name submitted with a form. Unique unless given. */
    name?: string;
    /** On its `<fieldset>`. */
    class?: Class;
  },
) {
  let $row: HTMLDivElement | undefined;
  const id = createUniqueId(),
    // as Tabs': each option's own, which the background follows
    anchor = (i: number) => `--segment-${id}-${i}`,
    chosen = () => props.options.findIndex((option) => option.value === props.value);
  createEffect(chosen, (i, prev) => slide($row, prev, i));
  return (
    <FieldGroup {...props}>
      <div
        ref={(el) => ($row = el)}
        style={{ "--fl-indicator": anchor(chosen()) }}
        class={[
          // as tall as other fields
          "relative inline-flex h-10 gap-1 p-0.5 rounded-lg border",
          props.error ? dangerEdge : "border-transparent contrast-more:border-fl-control",
          "bg-fl-fg/8",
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
                // positioned, so it's drawn over the background; its row's height, its text centred
                "relative flex items-center px-4 rounded-md text-sm/4 font-medium cursor-pointer",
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
                aria-invalid={props.error ? "true" : undefined}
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
    </FieldGroup>
  );
}

export { type SegmentedOption };
