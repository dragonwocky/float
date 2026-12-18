import { createSignal, lazy, Loading, Show } from "solid-js";

import { toComark, type RichText } from "../comark";
import { asEditor, fieldOf, type TabProps } from "../frame";
import type { EditorComponent, EditorComponents, EditorProp } from "../rich";
import { createCodeField } from "./CodeEditor";

// with TipTap, which is large, so it's only loaded once there's formatted text
const RichField = lazy(() => import("../richfield"));

// Comark, or TipTap's JSON in place of it, never both; changes from another version, resolved as code
type RichValue =
  | {
      /**
       * Its text, in Comark, kept as written until it's edited. What it can't format, e.g. a
       * callout, stays as its source, in a dashed box.
       */
      value?: string;
      /** Called as it's edited. */
      setValue?: (value: string) => void;
      /** The current version, which `value` is merged into, resolved as code, as on a CodeEditor. */
      merge?: string;
      json?: never;
      setJson?: never;
    }
  | {
      /**
       * Its text as TipTap's JSON, in place of `value`. One with a component that isn't in
       * `components` throws.
       */
      json?: RichText;
      /** Called as it's edited. */
      setJson?: (json: RichText) => void;
      value?: never;
      setValue?: never;
      merge?: never;
    };

// text as it's read, in an Editor, formatted as it's typed
export default function RichEditor(
  props: TabProps
    & RichValue & {
      /** Your own, by name: see [Editor components](/editor-components). Read once. */
      components?: EditorComponents;
      /** Stores an image and resolves to its address. Without it, images are added by address. */
      upload?: (file: File) => Promise<string>;
      /** Shown while it's empty. */
      placeholder?: string;
    },
) {
  // changes left to resolve are resolved as code, as they can't be drawn as text
  const code = createCodeField(props),
    // kept here too, for what the caller doesn't keep
    [own, setOwn] = createSignal<RichText>(),
    isJson = () => !!(props.json || props.setJson),
    json = () => props.json ?? own();
  return asEditor({
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    text: () => (isJson() ? toComark(json() ?? { type: "doc" }) : code.text()),
    invalid: code.invalid,
    view: (within) => {
      const field = fieldOf(within);
      return (
        <Show when={!code.conflicts().length} fallback={code.view(within)}>
          {/* about as tall as it'll be */}
          <Loading fallback={<div class="min-h-75" />}>
            <RichField
              label={field.label}
              control={field.control}
              text={isJson() ? undefined : code.text()}
              setText={code.setText}
              json={isJson() ? json() : undefined}
              setJson={(to) => {
                if (!props.json) setOwn(to);
                props.setJson?.(to);
              }}
              components={props.components}
              upload={props.upload}
              placeholder={props.placeholder}
              disabled={field.disabled}
            />
          </Loading>
        </Show>
      );
    },
  });
}

export { type EditorComponent, type EditorComponents, type EditorProp };
