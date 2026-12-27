import { CloseIcon } from "@solar-icons/solid-v2/bold/close";
import type { JSX } from "@solidjs/web";
import { createEffect, createMemo, createSignal, For, Show } from "solid-js";

import { useLocale } from "../locale";
import { activeRowClass, inputClass, listPad, optionIcon, rowClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";
import { Panel } from "./Popover";
import ScrollArea from "./ScrollArea";

type Suggestion = {
  value: string;
  label: string;
  icon?: () => JSX.Element;
};

// short values, typed in and shown as tags, e.g. labels or email addresses; each is added with
// enter or a comma, or picked from suggestions that match what's typed
export default function TagInput(
  props: FieldProps & {
    /** The tags. */
    values: string[];
    /** Called as tags are added or removed. */
    setValues: (values: string[]) => void;
    /**
     * Listed under it as it's focused, filtered by what's typed. One that's shown as something other
     * than its value is `{ value, label, icon }`, as its tag then is too.
     */
    suggestions?: (string | Suggestion)[];
    /** Before each tag and suggestion that hasn't its own, e.g. what kind of thing they are. */
    icon?: () => JSX.Element;
    /**
     * Whether a suggestion, by its label, matches what's typed, e.g. a fuzzy match.
     * @default contains, ignoring case
     */
    match?: (query: string, suggestion: string) => boolean;
    /** Only suggestions can be added, rather than anything typed. */
    strict?: boolean;
    /** One tag, which adding another replaces, rather than any number. */
    single?: boolean;
    /** Fades it to half, and hides its tags' remove buttons. */
    disabled?: boolean;
    /** Shown until there's a tag. */
    placeholder?: string;
    /** Submitted with a form once for each tag. */
    name?: string;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const words = useLocale();
  const [text, setText] = createSignal(""),
    [open, setOpen] = createSignal(false),
    // the suggestion the arrow keys are on, which enter adds; none, so enter adds what's typed
    [active, setActive] = createSignal(-1),
    suggestions = createMemo(() =>
      (props.suggestions ?? []).map((one): Suggestion =>
        typeof one === "string" ? { value: one, label: one } : one,
      ),
    ),
    // as its suggestion is shown, or itself if it was typed
    shownAs = (value: string): Suggestion =>
      suggestions().find((one) => one.value === value) ?? { value, label: value },
    matches = createMemo(() =>
      suggestions().filter(
        ({ value, label }) =>
          !props.values.includes(value)
          && (!text()
            || (props.match
              ? props.match(text(), label)
              : label.toLowerCase().includes(text().toLowerCase()))),
      ),
    ),
    shown = () => open() && matches().length > 0,
    show = () => {
      setOpen(true);
      setActive(-1);
    },
    // strict, what's typed is the suggestion it names, whatever its case, or nothing
    resolve = (value: string) =>
      props.strict
        ? suggestions().find((one) => one.label.toLowerCase() === value.toLowerCase())?.value
        : value,
    // a value already there isn't added twice
    put = (values: (string | undefined)[]) => {
      const added = values.filter(
        (value, i, all): value is string =>
          !!value && !props.values.includes(value) && all.indexOf(value) === i,
      );
      if (added.length) {
        props.setValues(props.single ? added.slice(-1) : [...props.values, ...added]);
        // chosen, so its list is out of the way of what's under it
        if (props.single) setOpen(false);
      }
      setText("");
      setActive(-1);
    },
    // pasted lists are split on their commas
    add = (typed: string) => put(typed.split(",").map((value) => resolve(value.trim()))),
    remove = (value: string) => props.setValues(props.values.filter((one) => one !== value));
  let $input: HTMLInputElement | undefined,
    $panel: HTMLElement | undefined,
    $list: HTMLElement | undefined,
    // the next focus is the field's own doing, so it doesn't open the list
    quiet = false;

  // braced, as scrolling returns a promise in some browsers, which isn't a cleanup
  createEffect(active, (i) => {
    $list?.children[i]?.scrollIntoView({ block: "nearest" });
  });

  const onKeyDown = (event: KeyboardEvent) => {
    const count = matches().length;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!props.suggestions) return;
      event.preventDefault();
      if (!shown()) return show();
      // through each suggestion, then back to what's typed
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => ((i + 1 + step + count + 1) % (count + 1)) - 1);
    } else if (event.key === "Enter") {
      // with nothing typed or picked, it submits a form around it, as an input does
      if (!text().trim() && active() < 0) return;
      // otherwise it adds what's typed, rather than submitting
      event.preventDefault();
      // strict, the best match stands in for what's typed
      if (active() >= 0) put([matches()[active()]?.value]);
      else if (props.strict) put([matches()[0]?.value]);
      else add(text());
    } else if (event.key === "Escape" && shown()) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Backspace" && !text() && props.values.length) {
      remove(props.values.at(-1)!);
    }
  };

  return (
    <Field {...props}>
      {(control) => (
        // a click anywhere in it types into it, as it looks like one field
        <div
          onClick={(event) => event.target === event.currentTarget && $input?.focus()}
          style={{ "anchor-name": `--${control.id}` }}
          class={[
            inputClass(props.error),
            // its values' and input's own 8px padding make up the rest of the inset
            "flex flex-wrap items-center gap-1.5 min-h-10 px-[calc(var(--fl-inset)-1px-(--spacing(2)))] py-1.75 cursor-text",
            "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-fl-accent",
          ]}
        >
          <For each={props.values}>
            {(value) => (
              <span
                data-bone
                class="inline-flex items-center gap-1 h-6 pl-2 pr-1 rounded-sm bg-fl-selected text-sm/5"
              >
                <Show when={shownAs(value).icon ?? props.icon}>
                  {(icon) => (
                    <span class="flex items-center h-lh text-fl-muted [&>*]:size-3.5 [&>img]:rounded-full [&>img]:object-cover">
                      {icon()()}
                    </span>
                  )}
                </Show>
                {shownAs(value).label}
                <button
                  type="button"
                  disabled={props.disabled}
                  aria-label={words.remove(shownAs(value).label)}
                  // keeps focus in the field, so its list stays as it was
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    // as it goes, focus moves to the field, without opening a list not asked for
                    const focused = document.activeElement === event.currentTarget;
                    remove(value);
                    if (focused) {
                      quiet = true;
                      $input?.focus();
                    }
                  }}
                  class="p-0.5 rounded-xs text-fl-muted not-disabled:hover:text-fl-fg cursor-pointer disabled:cursor-default"
                >
                  <CloseIcon aria-hidden="true" class="size-3" />
                </button>
                {/* disabled too, so a form leaves it out, as it does any disabled field */}
                <Show when={props.name}>
                  <input type="hidden" name={props.name} value={value} disabled={props.disabled} />
                </Show>
              </span>
            )}
          </For>
          <input
            {...control}
            ref={(el) => ($input = el)}
            data-bone
            enterkeyhint="enter"
            disabled={props.disabled}
            autocomplete="off"
            // with suggestions, per the aria combobox pattern
            role={props.suggestions ? "combobox" : undefined}
            aria-autocomplete={props.suggestions ? "list" : undefined}
            aria-expanded={props.suggestions ? (shown() ? "true" : "false") : undefined}
            aria-controls={props.suggestions ? `${control.id}-list` : undefined}
            aria-activedescendant={active() >= 0 ? `${control.id}-${active()}` : undefined}
            value={text()}
            placeholder={props.values.length ? undefined : props.placeholder}
            onInput={(event) => {
              const typed = event.currentTarget.value;
              show();
              if (!typed.includes(",")) {
                setText(typed);
                return;
              }
              add(typed);
              // cleared here too, as the text it's bound to may already be empty, e.g. after a paste
              event.currentTarget.value = "";
            }}
            onFocus={() => (quiet ? (quiet = false) : show())}
            // closed while it's focused, e.g. once one's chosen
            onClick={() => !open() && show()}
            onKeyDown={onKeyDown}
            onBlur={() => {
              setOpen(false);
              add(text());
            }}
            class="grow w-0 min-w-24 h-6 px-2 bg-transparent text-sm/5 outline-none placeholder:text-fl-subtle"
          />
          <Panel
            ref={(el) => ($panel = el)}
            id={`${control.id}-popup`}
            // the field around the input and the chosen values, which it's anchored to
            anchor={`--${control.id}`}
            trigger={() => $panel?.parentElement ?? undefined}
            open={shown()}
            dropdown
            class="max-h-60 open:flex flex-col"
          >
            <ScrollArea class="min-h-0">
              <ul
                ref={(el) => ($list = el)}
                id={`${control.id}-list`}
                role="listbox"
                aria-label={props.label}
                class={listPad}
              >
                <For each={matches()}>
                  {(suggestion, i) => (
                    <li
                      id={`${control.id}-${i()}`}
                      role="option"
                      aria-selected={active() === i() ? "true" : "false"}
                      // keeps focus in the field
                      onPointerDown={(event) => event.preventDefault()}
                      onClick={() => put([suggestion.value])}
                      onPointerMove={() => setActive(i())}
                      class={[rowClass, active() === i() && activeRowClass]}
                    >
                      <Show when={suggestion.icon ?? props.icon}>
                        {(icon) => <span class={optionIcon}>{icon()()}</span>}
                      </Show>
                      <span class="truncate">{suggestion.label}</span>
                    </li>
                  )}
                </For>
              </ul>
            </ScrollArea>
          </Panel>
        </div>
      )}
    </Field>
  );
}
