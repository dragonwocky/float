import X from "@lucide/solid/icons/x";
import { createEffect, createMemo, createSignal, For } from "solid-js";

import { useStrings } from "../strings";
import { inputClass } from "../styles";
import type { Class } from "../types";
import Field, { type FieldProps } from "./Field";
import { Panel } from "./Popover";
import ScrollArea from "./ScrollArea";

// short values, typed in and shown as tags, e.g. labels or email addresses; each is added with
// enter or a comma, or picked from suggestions that match what's typed
export default function Combobox(
  props: FieldProps & {
    values: string[];
    setValues: (values: string[]) => void;
    // listed under it, filtered by what's typed
    suggestions?: string[];
    // whether a suggestion matches what's typed: by default, if it contains it, ignoring case
    match?: (query: string, suggestion: string) => boolean;
    // only suggestions can be added, rather than anything typed
    strict?: boolean;
    // one tag, which another replaces, rather than any number
    single?: boolean;
    disabled?: boolean;
    placeholder?: string;
    // submitted with a form once for each value
    name?: string;
    class?: Class;
  },
) {
  const words = useStrings();
  const [text, setText] = createSignal(""),
    [open, setOpen] = createSignal(false),
    // the suggestion the arrow keys are on, which enter adds; none, so enter adds what's typed
    [active, setActive] = createSignal(-1),
    matches = createMemo(() =>
      (props.suggestions ?? []).filter(
        (suggestion) =>
          !props.values.includes(suggestion)
          && (!text()
            || (props.match
              ? props.match(text(), suggestion)
              : suggestion.toLowerCase().includes(text().toLowerCase()))),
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
        ? props.suggestions?.find((one) => one.toLowerCase() === value.toLowerCase())
        : value,
    // pasted lists are split on their commas; a value already there isn't added twice
    add = (typed: string) => {
      const added = typed
        .split(",")
        .map((value) => resolve(value.trim()))
        .filter(
          (value, i, all): value is string =>
            !!value && !props.values.includes(value) && all.indexOf(value) === i,
        );
      if (added.length) {
        props.setValues(props.single ? added.slice(-1) : [...props.values, ...added]);
      }
      setText("");
      setActive(-1);
    },
    remove = (value: string) => props.setValues(props.values.filter((one) => one !== value));
  let $input: HTMLInputElement | undefined,
    $panel: HTMLElement | undefined,
    $list: HTMLElement | undefined,
    // the next focus is the field's own doing, so it doesn't open the list
    quiet = false;

  createEffect(shown, (shown) => {
    if (!$panel || shown === $panel.matches(":popover-open")) return;
    if (shown) $panel.showPopover();
    else $panel.hidePopover();
  });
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
      const picked =
        active() >= 0 ? matches()[active()] : props.strict && text() ? matches()[0] : text();
      add(picked ?? "");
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
            "flex flex-wrap items-center gap-1.5 min-h-10 px-2 py-1.75 cursor-text",
            "has-focus-visible:outline-2 has-focus-visible:-outline-offset-1 outline-fl-accent",
          ]}
        >
          <For each={props.values}>
            {(value) => (
              <span
                data-bone
                class="inline-flex items-center gap-1 h-6 pl-2 pr-1 rounded-sm bg-fl-selected text-sm/5"
              >
                {value}
                <button
                  type="button"
                  disabled={props.disabled}
                  aria-label={words.remove(value)}
                  // pressed, it leaves focus where it is, so the field keeps it and its list stays
                  // as it was
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    // tabbed to, it's about to go, so focus moves to the field, without opening
                    // the list, as it's not been asked for
                    const focused = document.activeElement === event.currentTarget;
                    remove(value);
                    if (focused) {
                      quiet = true;
                      $input?.focus();
                    }
                  }}
                  class="p-0.5 rounded-xs text-fl-muted not-disabled:hover:text-fl-fg cursor-pointer disabled:cursor-default"
                >
                  <X aria-hidden="true" class="size-3" />
                </button>
                <input type="hidden" name={props.name} value={value} />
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
            manual
            dropdown
            class="max-h-60 open:flex flex-col"
          >
            <ScrollArea class="min-h-0">
              <ul
                ref={(el) => ($list = el)}
                id={`${control.id}-list`}
                role="listbox"
                aria-label={props.label}
                class="p-1.75"
              >
                <For each={matches()}>
                  {(suggestion, i) => (
                    <li
                      id={`${control.id}-${i()}`}
                      role="option"
                      // a line tall, as a Select's options are
                      data-untrimmed
                      aria-selected={active() === i() ? "true" : "false"}
                      // keeps focus in the field
                      onPointerDown={(event) => event.preventDefault()}
                      onClick={() => add(suggestion)}
                      onPointerMove={() => setActive(i())}
                      class={[
                        // as a Select's options
                        "flex items-center rounded-[calc(var(--radius-lg)-1px)] px-3 py-2 text-sm/5 cursor-pointer",
                        "hover:bg-fl-selected",
                        active() === i()
                          && "bg-fl-selected forced-colors:outline-solid forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]",
                      ]}
                    >
                      {/* inside, as truncated text's clip is widened with margins, which would pull
                      the options together */}
                      <span class="truncate">{suggestion}</span>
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
