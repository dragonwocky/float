import type { JSX } from "@solidjs/web";
import { createUniqueId, Show, type ParentProps } from "solid-js";

import type { Class } from "../types";
import { described, Notes, Optional, type FieldProps } from "./Field";

// several fields under one name, e.g. an address's, named by a <legend> drawn as a heading, so
// it reads apart from their labels; its hint, under the legend, and its error describe them all
export default function Fieldset(
  props: ParentProps<
    FieldProps & {
      /** Its fields, spaced with a Stack: `group` for fields, closer for checkboxes. */
      children?: JSX.Element;
      /** Disables all of its fields. */
      disabled?: boolean;
      /** On its `<fieldset>`. */
      class?: Class;
    }
  >,
) {
  const id = createUniqueId();
  return (
    <fieldset aria-describedby={described(id, props)} disabled={props.disabled} class={props.class}>
      {/* the fieldset's first child, so it names the group; as a level 3 Heading */}
      <legend class={["text-lg font-semibold text-fl-fg", props.hideLabel && "sr-only"]}>
        <span data-bone="text">{props.label}</span>
        <Show when={props.optional}>
          <Optional />
        </Show>
      </legend>
      <Show when={props.hint}>
        <p id={`${id}-hint`} class="mt-1.5 text-sm text-fl-muted">
          {props.hint}
        </p>
      </Show>
      {/* apart from the legend as a Form's fields are from each other */}
      <div class={!props.hideLabel && "mt-6"}>{props.children}</div>
      <Notes id={id} error={props.error} />
    </fieldset>
  );
}
