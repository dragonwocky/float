import type { JSX } from "@solidjs/web";
import { children, createEffect, createMemo, createSignal, For, Show, untrack } from "solid-js";

import { Frame } from "../code";
import type { Class } from "../types";
import Field, { type Control, type FieldProps } from "./Field";
import InCode from "./InCode";

// what every child of an Editor takes for its tab
type EditorTabProps = {
  // shown above it, inside the border; a tab each when there's more than one
  name?: string;
  // before its name, e.g. its tool's logo
  icon?: JSX.Element;
};

// what a child gives its Editor, to draw when its tab's shown
type EditorTab = EditorTabProps & {
  // what's copied, for one that has text
  text?: () => string;
  // why its form can't be submitted, whether its tab's shown or not
  invalid?: () => string;
  toolbar?: (disabled?: boolean) => JSX.Element;
  view: (field: EditorField) => JSX.Element;
};

// what an Editor gives the child that's shown
type EditorField = {
  label: string;
  disabled?: boolean;
  control: Control;
  // the copy button, beside the first line when there's no row above for it
  copy: () => JSX.Element;
};

// a child isn't drawn where it's written, but read by its Editor
const asChild = (tab: EditorTab) => tab as unknown as JSX.Element;

// a field for code or formatted text, or for several, on a tab each: its children are CodeEditors,
// RichEditors and EditorViews
export default function Editor(
  props: FieldProps & {
    children: JSX.Element;
    // the name of the one shown; unset, it's kept here, from the first
    tab?: string;
    setTab?: (name: string) => void;
    disabled?: boolean;
    toolbar?: JSX.Element;
    actions?: JSX.Element;
    class?: Class;
  },
) {
  const all = children(() => props.children).toArray,
    // less what a condition left out, e.g. false
    tabs = () =>
      (all() as unknown[]).filter(
        (child): child is EditorTab => child instanceof Object && "view" in child,
      ),
    [own, setOwn] = createSignal<string>(),
    shown = () => {
      const name = props.tab ?? own();
      return tabs().find((tab) => tab.name === name) ?? tabs()[0];
    },
    // drawn once each, as they're read more than once
    toolbar = createMemo(() => shown()?.toolbar?.(props.disabled)),
    files = createMemo(() =>
      tabs().length > 1
        ? tabs().map((tab) => ({ name: tab.name ?? "", icon: tab.icon }))
        : undefined,
    );
  return (
    <Field {...props}>
      {(control) => (
        <>
          <Frame
            field={props}
            files={files()}
            filename={shown()?.name}
            setFilename={(name) => {
              setOwn(name);
              props.setTab?.(name);
            }}
            copyText={shown()?.text?.()}
            // only when there is one, as it adds a row above
            toolbar={
              toolbar() || props.toolbar ? (
                <>
                  {toolbar()}
                  {props.toolbar}
                </>
              ) : undefined
            }
            actions={props.actions}
          >
            {(copy) => (
              <Show when={shown()} keyed>
                {(tab) =>
                  untrack(() =>
                    tab.view({
                      get label() {
                        return props.label;
                      },
                      get disabled() {
                        return props.disabled;
                      },
                      control,
                      copy,
                    }),
                  )
                }
              </Show>
            )}
          </Frame>
          {/* what's wrong on another tab stops the form too */}
          <For each={tabs()}>
            {(tab) => (
              <Show when={tab !== shown() && tab.invalid?.()}>
                {(message) => (
                  <Invalid
                    label={props.label}
                    message={tab.name ? `${tab.name}: ${message()}` : message()}
                  />
                )}
              </Show>
            )}
          </For>
        </>
      )}
    </Field>
  );
}

// a tab of an Editor's that's only looked at, e.g. a Comark of what's written on another
function EditorView(props: EditorTabProps & { children: JSX.Element }) {
  return asChild({
    get name() {
      return props.name;
    },
    get icon() {
      return props.icon;
    },
    view: () => <InCode value={true}>{props.children}</InCode>,
  });
}

// a field that's only there to stop its form, and say why
function Invalid(props: { label: string; message: string }) {
  let $field: HTMLTextAreaElement | undefined;
  createEffect(
    () => props.message,
    (message) => $field?.setCustomValidity(message),
  );
  return (
    <textarea ref={(el) => ($field = el)} aria-label={props.label} tabindex="-1" class="sr-only" />
  );
}

export { asChild, EditorView, type EditorField, type EditorTab, type EditorTabProps };
