import { createUniqueId, For } from "solid-js";

import type { Class } from "../types";
import Field from "./Field";

type Option = { value: string; label: string; disabled?: boolean };

// one of two to four short options, as a row of buttons; native radios, so arrow keys move
// between them, as in a Radio
export default function Segmented(props: {
  label: string;
  options: Option[];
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
  const id = createUniqueId(),
    // as Tabs': each option's own, which the background follows
    anchor = (i: number) => `--segment-${id}-${i}`,
    chosen = () => props.options.findIndex((option) => option.value === props.value);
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
          style={{ "--segment": anchor(chosen()) }}
          class={[
            "relative inline-flex gap-1 p-0.5 rounded-lg border border-sp-border",
            // the chosen option's background, which slides to the next one chosen, as Tabs' does
            "before:absolute before:[position-anchor:var(--segment)] before:rounded-md before:bg-sp-selected",
            "before:[top:anchor(top)] before:[left:anchor(left)]",
            "before:[width:anchor-size(width)] before:[height:anchor-size(height)]",
            "motion-safe:before:transition-[left,width] motion-safe:before:duration-200 motion-safe:before:ease-[ease]",
            (chosen() < 0 && "before:hidden") || "not-supports-[position-anchor:--a]:before:hidden",
            props.error && "ring-1 ring-sp-danger",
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
                  "text-sp-muted not-has-disabled:hover:text-sp-fg has-checked:text-sp-fg",
                  "not-supports-[position-anchor:--a]:has-checked:bg-sp-selected",
                  "has-disabled:opacity-50 has-disabled:cursor-default",
                  // the radio's focus, shown around its button
                  "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-sp-accent",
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

export { type Option };
