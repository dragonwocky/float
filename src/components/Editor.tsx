import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import { Tabbed, type TabbedProps } from "../frame";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";

// a Frame that's a field, for code or formatted text, or for several, on a tab each: its children
// are CodeEditors and RichEditors, and a Frame's
export default function Editor(
  props: ParentProps<
    FieldProps
      & TabbedProps & {
        /**
         * CodeEditors and RichEditors, and Codes and Views beside them. With more than one, each
         * has a tab, in their order.
         */
        children?: JSX.Element;
        /** Fades it to half. */
        disabled?: boolean;
        /** For size and position. */
        class?: Class;
      }
  >,
) {
  return (
    <Field {...props}>
      {(control) => (
        <Tabbed
          tab={props.tab}
          setTab={props.setTab}
          actions={props.actions}
          footer={props.footer}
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
