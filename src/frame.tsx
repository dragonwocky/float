import { CheckIcon } from "@solar-icons/solid-v2/bold/check";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import type { JSX } from "@solidjs/web";
import {
  children,
  createEffect,
  createMemo,
  createSignal,
  For,
  Show,
  untrack,
  useContext,
  type ParentProps,
} from "solid-js";

import Button from "./components/Button";
import type { Control } from "./components/Field";
import Icon from "./components/Icon";
import InFrame from "./components/InFrame";
import ScrollArea from "./components/ScrollArea";
import { SurfaceHeader } from "./components/Surface";
import { useLocale } from "./locale";
import { bleedClass, surfaceClass } from "./styles";
import type { Class } from "./types";

// what Frame and Editor share: their frame, and a tab for each of their children

// what each child takes
type TabProps = {
  /**
   * Above it, inside the border, e.g. `compose.yaml`; with others in a Frame or an Editor, on its
   * tab, so each needs one.
   */
  name?: string;
  /** Before its name on its tab, e.g. its tool's logo. */
  icon?: JSX.Element;
};

// what each child gives its parent, to draw when its tab's shown
type Tab = TabProps & {
  // what's copied, for one that has text, and the copy button's label, if that isn't Copy
  text?: () => string | undefined;
  copyLabel?: () => string | undefined;
  // why its form can't be submitted, whether its tab's shown or not
  invalid?: () => string;
  // its own, at the header's end, e.g. a Code's diff toggle
  actions?: (disabled?: boolean) => JSX.Element;
  // given its field, in an Editor, and the copy button to draw beside its first line when there's
  // no row above for it
  view: (within: { field?: TabField; copy: () => JSX.Element }) => JSX.Element;
};

type TabField = { label: string; control: Control; error?: string; disabled?: boolean };

// a child isn't drawn where it's written, but read by its parent
const asChild = (tab: Tab) => tab as unknown as JSX.Element;

// an editor is only drawn by an Editor, whose label it needs
const misplaced =
    "CodeEditor and RichEditor go directly in an Editor, not alone or in a View or Frame",
  asEditor = (tab: Tab) => {
    if (useContext(InFrame) !== "child") throw new Error(misplaced);
    return asChild(tab);
  },
  fieldOf = (within: { field?: TabField }) => {
    if (!within.field) throw new Error(misplaced);
    return within.field;
  };

type TabbedProps = {
  /** The `name` of the one shown; unset, it keeps that itself, from the first. */
  tab?: string;
  /** Called with the one whose tab is pressed. */
  setTab?: (name: string) => void;
  /** Small Buttons at the end of its header, beside the copy button, as on a Frame. */
  actions?: JSX.Element;
  /** A bar under it, e.g. a field and a button to save what's in it. */
  footer?: JSX.Element;
};

// a frame around children that are Tabs
function Tabbed(props: ParentProps<TabbedProps & { field?: TabField; class?: Class }>) {
  const outer = useContext(InFrame);
  return (
    <InFrame value="child">
      <Children {...props} outer={outer} />
    </InFrame>
  );
}

// only its children are within it: what's drawn of them, or in its header, isn't
function Children(
  props: ParentProps<TabbedProps & { field?: TabField; class?: Class }> & {
    outer: "child" | "content" | false;
  },
) {
  const all = children(() => props.children).toArray,
    // less what a condition left out, e.g. false
    tabs = createMemo(() =>
      (all() as unknown[]).filter(
        (child): child is Tab => child instanceof Object && "view" in child,
      ),
    ),
    [own, setOwn] = createSignal<string>(),
    shown = () => {
      const name = props.tab ?? own();
      return tabs().find((tab) => tab.name === name) ?? tabs()[0];
    };
  return (
    <InFrame value={props.outer}>
      <FrameBox
        tab={shown()}
        tabs={tabs().length > 1 ? tabs() : undefined}
        setTab={(name) => {
          setOwn(name);
          props.setTab?.(name);
        }}
        field={props.field}
        actions={props.actions}
        footer={props.footer}
        class={props.class}
      />
      {/* what's wrong on another tab stops the form too */}
      <For each={tabs()}>
        {(tab) => (
          <Show when={tab !== shown() && tab.invalid?.()}>
            {(message) => (
              <Invalid
                label={props.field?.label}
                message={tab.name ? `${tab.name}: ${message()}` : message()}
              />
            )}
          </Show>
        )}
      </For>
    </InFrame>
  );
}

// the border, and the name or tabs with a copy button above the one that's shown
function FrameBox(props: {
  tab: Tab | undefined;
  // each a button above it
  tabs?: Tab[];
  setTab?: (name: string) => void;
  // when it's a field's, as an Editor's is
  field?: TabField;
  actions?: JSX.Element;
  footer?: JSX.Element;
  class?: Class;
}) {
  const words = useLocale(),
    // in another's, e.g. a Code in a View, it's drawn without its own
    framed = useContext(InFrame) === "content",
    copyText = () => props.tab?.text?.(),
    // drawn once each, as they're read more than once
    own = createMemo(() => props.tab?.actions?.(props.field?.disabled)),
    buttons = createMemo(() =>
      props.tabs?.map((tab) => ({ name: tab.name ?? "", icon: tab.icon })),
    );
  // whether copying worked, until it's shown long enough to read
  const [copied, setCopied] = createSignal<boolean>();
  let resetting: ReturnType<typeof setTimeout> | undefined;
  const header = () => !!(buttons() || props.tab?.name || own() || props.actions),
    copy = () => (
      <Button
        size="small"
        label={
          copied() === undefined
            ? (props.tab?.copyLabel?.() ?? words.copy)
            : copied()
              ? words.copied
              : words.copyFailed
        }
        onClick={async () => {
          // refused without permission, or outside https
          const done = await navigator.clipboard.writeText(copyText() ?? "").then(
            () => true,
            () => false,
          );
          setCopied(done);
          clearTimeout(resetting);
          resetting = setTimeout(() => setCopied(undefined), 2000);
        }}
      >
        <Icon>
          <Show when={copied()} fallback={<CopyIcon />}>
            <CheckIcon />
          </Show>
        </Icon>
      </Button>
    ),
    hasCopy = () => copyText() !== undefined;
  return (
    // the code's lines share line boxes with its background, so none is trimmed
    <div data-untrimmed class={props.class}>
      <div
        data-bone={props.field && ""}
        class={[
          "relative text-fl-fg",
          framed
            ? "rounded-b-[inherit]"
            : [
                // drawn as a table is, so it runs to a modal form's edges
                surfaceClass({ table: true }),
                bleedClass,
                // the code's or rich text's focus outlines the card, not its file tabs' or copy button's
                "has-[:is([data-code],[data-rich]):focus-visible]:outline-2 -outline-offset-1",
              ],
          props.field?.error ? "border-fl-danger! outline-fl-danger" : "outline-fl-accent",
          props.field?.disabled && "opacity-50",
        ]}
      >
        {/* the copy button: in the name's row, or beside the code without one */}
        <Show when={header()}>
          {/* as tall with a name alone as with tabs or buttons, and its border */}
          <SurfaceHeader
            // tabs are padded themselves, so their text lines up with a name's
            class={buttons() ? "pl-2.5" : "pl-(--fl-inset)"}
            actions={
              <div role="group" aria-label={words.codeActions} class="flex items-center gap-1">
                {own()}
                {props.actions}
                <Show when={hasCopy()}>{copy()}</Show>
              </div>
            }
          >
            <Show
              when={buttons()}
              fallback={<p class="truncate font-mono text-xs text-fl-muted">{props.tab?.name}</p>}
            >
              {(buttons) => (
                <ScrollArea orientation="horizontal" class="min-w-0" content="flex gap-1">
                  <For each={buttons()}>
                    {(button) => (
                      <button
                        type="button"
                        aria-pressed={button.name === props.tab?.name ? "true" : "false"}
                        onClick={() => props.setTab?.(button.name)}
                        class={[
                          "shrink-0 flex items-center gap-1.5 px-1.5 py-1.5 rounded-md font-mono text-xs cursor-pointer",
                          button.name === props.tab?.name
                            ? "text-fl-fg bg-fl-selected"
                            : "text-fl-muted hover:text-fl-fg hover:bg-fl-hover",
                        ]}
                      >
                        <Show when={button.icon}>
                          <Icon>{button.icon}</Icon>
                        </Show>
                        {button.name}
                      </button>
                    )}
                  </For>
                </ScrollArea>
              )}
            </Show>
          </SurfaceHeader>
        </Show>
        <Show when={props.tab} keyed>
          {(tab) =>
            untrack(() =>
              tab.view({
                get field() {
                  return props.field;
                },
                copy: () => <Show when={!header() && hasCopy()}>{copy()}</Show>,
              }),
            )
          }
        </Show>
        {props.footer && (
          <div
            class={[
              "p-3 flex justify-end gap-2 border-t rounded-b-(--fl-inner)",
              "bg-fl-surface border-fl-border",
            ]}
          >
            {props.footer}
          </div>
        )}
        <span aria-live="polite" class="sr-only">
          {copied() === undefined ? "" : copied() ? words.copied : words.copyFailed}
        </span>
      </div>
    </div>
  );
}

// a field that's only there to stop its form, and say why
function Invalid(props: { label?: string; message: string }) {
  let $field: HTMLTextAreaElement | undefined;
  createEffect(
    () => props.message,
    (message) => $field?.setCustomValidity(message),
  );
  return (
    <textarea ref={(el) => ($field = el)} aria-label={props.label} tabindex="-1" class="sr-only" />
  );
}

export {
  asChild,
  asEditor,
  fieldOf,
  FrameBox,
  Tabbed,
  type Tab,
  type TabbedProps,
  type TabField,
  type TabProps,
};
