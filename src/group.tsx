import { createUniqueId, Show, type ParentProps } from "solid-js";

import { described, Notes, Optional, type FieldProps } from "./components/Field";
import type { Class } from "./types";

// one field of several controls, e.g. Radios: a <fieldset> whose <legend> is drawn as a field's
// label, described by the hint and error under it
export default function FieldGroup(
  props: ParentProps<FieldProps & { disabled?: boolean; class?: Class }>,
) {
  const id = createUniqueId();
  return (
    <fieldset aria-describedby={described(id, props)} disabled={props.disabled} class={props.class}>
      {/* as a Label; the fieldset's first child, so it names the group */}
      <legend class={["mb-3 text-sm font-medium text-fl-fg", props.hideLabel && "sr-only"]}>
        <span data-bone="text">{props.label}</span>
        <Show when={props.optional}>
          <Optional />
        </Show>
      </legend>
      {props.children}
      <Notes id={id} hint={props.hint} error={props.error} />
    </fieldset>
  );
}
