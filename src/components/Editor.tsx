import type { ParentProps } from "solid-js";

import { Tabbed, type TabbedProps } from "../frame";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";

// a Viewer that's a field, for code or formatted text, or for several, on a tab each: its children
// are CodeEditors and RichEditors, and a Viewer's
export default function Editor(
  props: ParentProps<FieldProps & TabbedProps & { disabled?: boolean; class?: Class }>,
) {
  return (
    <Field {...props}>
      {(control) => (
        <Tabbed
          tab={props.tab}
          setTab={props.setTab}
          toolbar={props.toolbar}
          actions={props.actions}
          field={{
            control,
            get label() {
              return props.label;
            },
            get error() {
              return props.error;
            },
            get disabled() {
              return props.disabled;
            },
          }}
        >
          {props.children}
        </Tabbed>
      )}
    </Field>
  );
}
