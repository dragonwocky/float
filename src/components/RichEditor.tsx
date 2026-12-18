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
       * Its text, in Comark. It stays as it's written until it's edited formatted, then is written
       * in one style. What can't be held as formatted text, e.g. a table, HTML or a component that
       * isn't in `components`, is kept as its source, in a dashed box that can be typed in.
       */
      value?: string;
      /** Called with it as it's edited. */
      setValue?: (value: string) => void;
      /**
       * With `value`, the current version, which `value` is merged into as incoming, as on a
       * CodeEditor. Its changes are shown as code to resolve, as formatted text can't hold both
       * sides, and it's formatted again once they are.
       */
      merge?: string;
      json?: never;
      setJson?: never;
    }
  | {
      /**
       * In place of `value`, its text as TipTap's JSON, to store as it is; it takes one or the
       * other, and `toComark` and `fromComark` turn each into the other. One with a component that
       * isn't in `components` throws, rather than losing it.
       */
      json?: RichText;
      /** Called with it as it's edited, in place of `setValue`. */
      setJson?: (json: RichText) => void;
      value?: never;
      setValue?: never;
      merge?: never;
    };

// text as it's read, in an Editor, formatted as it's typed
export default function RichEditor(
  props: TabProps
    & RichValue & {
      /**
       * Your own, in its Insert and slash menus, by the names they have in it: `{ label,
       * description?, icon?, kind, props, component }`. `description` is under its label in those
       * menus, and `icon` draws its icon beside it, e.g. `() => <InfoCircleIcon />`; without one,
       * it's a widget's. Read once. A `container`'s children are edited in place, a `block` has
       * none, and `inline` sits in a line of text. `component` draws it, given its props, and its
       * children if it's a container. `props` are its settings, each a field in the dialog that
       * edits it: `{ label, hint?, optional?, type?, options?, default? }`. `type` is `string`,
       * `number` or `boolean`, and `options` are a string's choices. One left empty is `null`.
       */
      components?: EditorComponents;
      /**
       * Stores an image and resolves to its address; one that throws can be tried again. Without
       * it, images are added by address alone.
       */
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
