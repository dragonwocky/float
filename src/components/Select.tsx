import ChevronDown from "@lucide/solid/icons/chevron-down";
import Search from "@lucide/solid/icons/search";
import type { JSX } from "@solidjs/web";
import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  For,
  Show,
  untrack,
} from "solid-js";

import { dangerEdge, pickerClass as defaultPickerClass, styledSelect as styled } from "../styles";
import type { Class } from "../types";
import Clear from "./Clear";
import { described, Label, Notes } from "./Field";

declare module "@solidjs/web" {
  namespace JSX {
    interface IntrinsicElements {
      selectedcontent: JSX.HTMLAttributes<HTMLElement>;
    }
  }
}

type Option = {
  value: string;
  label: string;
  icon?: () => JSX.Element;
  disabled?: boolean;
};

// an option's icon or image, a line tall so it centres on its label, and copied into the button
// a multiple select's last option, which chooses all of them or none
const TOGGLE_ALL = "";

const optionIcon =
  "flex items-center shrink-0 h-lh text-fl-muted [&>svg]:size-4 [&>img]:size-4 [&>img]:rounded-full [&>img]:object-cover";

// a customizable select: designed in css, while the browser keeps keyboard and screen reader support.
// typing filters its options, in place of the browser's jump to the first match
export default function Select(props: {
  label: string;
  // icon, before its label, is any icon or a small image, e.g. a flag
  options: Option[];
  value?: string;
  setValue?: (value: string) => void;
  // given instead, for choosing any number of options
  values?: string[];
  setValues?: (values: string[]) => void;
  // what clearing a multi-select restores: none for forms, all for filters
  clearTo?: "all" | "none";
  // whether to show the option filter in browsers with a styled picker
  searchable?: boolean;
  // custom trigger contents, e.g. a sidebar item instead of a field control
  trigger?: (selected: Option | undefined) => JSX.Element;
  // classes on the custom trigger and its fallback
  triggerClass?: Class;
  pickerClass?: Class;
  "aria-keyshortcuts"?: string;
  // shown, disabled, when there's nothing to choose
  empty?: string;
  // whether an option's label matches what's typed: by default, if it contains it, ignoring case
  match?: (query: string, label: string) => boolean;
  // shown until something is chosen, rather than defaulting to the first option
  placeholder?: string;
  // before its label, e.g. a filter icon that says what it picks
  icon?: () => JSX.Element;
  // for a select whose purpose is clear from where it sits, e.g. in a table row
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  disabled?: boolean;
  // fills its parent, instead of sizing to its contents
  fullWidth?: boolean;
  name?: string;
  class?: Class;
}) {
  const id = createUniqueId(),
    [query, setQuery] = createSignal(""),
    searchable = () => props.searchable !== false,
    // props may be worked out again each time they're read
    options = createMemo(() => props.options),
    // matched once per keystroke, rather than for each place an option is checked
    matching = createMemo(
      () =>
        new Set(
          query()
            ? options().filter((option) =>
                props.match
                  ? props.match(query(), option.label)
                  : option.label.toLowerCase().includes(query().toLowerCase()),
              )
            : options(),
        ),
    ),
    matches = (option: (typeof props.options)[number]) => !searchable() || matching().has(option),
    values = createMemo(() => props.values),
    chosen = createMemo(() => options().filter(({ value }) => values()?.includes(value))),
    selected = createMemo(() =>
      values()
        ? chosen()[0]
        : (options().find((option) => option.value === props.value)
          ?? (!props.placeholder ? options()[0] : undefined)),
    ),
    allChosen = () => chosen().length === options().length,
    first = createMemo(() => options().find((option) => !option.disabled && matches(option))),
    noMatches = () => searchable() && !!query() && !matching().size,
    clearTo = () => props.clearTo ?? "none",
    clearable = () =>
      !!options().length
      && (values()
        ? !!props.setValues && (clearTo() === "all" ? !allChosen() : !!chosen().length)
        : !!props.setValue && !!props.value && !!props.placeholder),
    clear = () => {
      if (values())
        props.setValues?.(clearTo() === "all" ? options().map((option) => option.value) : []);
      else props.setValue?.("");
    },
    // a filter doesn't outlast the dropdown it was typed into
    reset = (select: HTMLSelectElement) => {
      if (!select.matches(":open")) setQuery("");
    };

  let $filter: HTMLInputElement | undefined, $select: HTMLSelectElement | undefined;
  // browsers choose for themselves when the options change
  const value = () => (options().length && props.value) || "",
    sync = (value: string) => {
      if ($select && !$select.multiple) $select.value = value;
    };
  createEffect(
    () => [value(), options()] as const,
    ([value]) => sync(value),
  );

  const // scripts can't choose an option as a click does, or close the dropdown
    choose = (select: HTMLSelectElement, value: string) => {
      const all = values();
      if (all) {
        return props.setValues?.(
          all.includes(value) ? all.filter((one) => one !== value) : [...all, value],
        );
      }
      if (value !== props.value) props.setValue?.(value);
      // closes by having nothing to show it with
      select.style.appearance = "none";
      void select.offsetWidth;
      select.style.appearance = "";
      select.focus();
    },
    // leaves the keys that edit text to the filter, and the rest to the browser
    onKeyDown = (event: KeyboardEvent & { currentTarget: HTMLSelectElement }) => {
      // the browser's own keys, with nothing to filter
      if (!styled || !searchable()) return;
      const select = event.currentTarget,
        open = select.matches(":open"),
        { key } = event,
        option = select.querySelector<HTMLOptionElement>("option:not([hidden], :disabled)");
      if (event.target === $filter) {
        if (key !== "ArrowDown" && key !== "Enter") return;
        // enter would submit a form around the select
        event.preventDefault();
        const match = first();
        if (match && key === "ArrowDown") option?.focus();
        if (match && key === "Enter" && query()) choose(select, match.value);
        return;
      }
      reset(select);
      if (open && key === "ArrowUp" && event.target === option) {
        event.preventDefault();
        $filter?.focus();
        return;
      }
      const modified = event.ctrlKey || event.metaKey || event.altKey,
        types = key.length === 1 && key !== " ";
      if (!open && (modified || !types)) return;
      if (!types && !["Backspace", "Delete", "ArrowLeft", "ArrowRight"].includes(key)) return;
      if (!open) select.showPicker();
      // focused before the key acts, so it acts on the filter
      $filter?.focus();
    };

  // added by script, as html's parser moves an input out of a select
  const filter = () => (
    <input
      ref={(el) => ($filter = el)}
      aria-label="Filter options"
      placeholder="Type to filter..."
      spellcheck="false"
      autocomplete="off"
      autofocus
      value={query()}
      onInput={(event) => {
        event.stopPropagation();
        setQuery(event.currentTarget.value);
      }}
      // not a choice of the select's
      onChange={(event) => event.stopPropagation()}
      class="grow w-0 min-w-28 py-2 text-sm/5 bg-transparent font-mono font-normal outline-none placeholder-shown:font-sans placeholder:text-fl-subtle"
    />
  );

  // for the browser's own list: chooses an option, or not, as a click in the styled one does
  const toggle = ($option: HTMLOptionElement, selected: boolean) => {
    const $select = $option.closest("select")!;
    $option.selected = selected;
    $select.focus();
    onChange({ currentTarget: $select });
  };

  const onChange = ({ currentTarget: select }: { currentTarget: HTMLSelectElement }) => {
    if (!props.values) {
      if (options().find((option) => option.value === select.value)?.disabled) return sync(value());
      return props.setValue?.(select.value);
    }
    const picked = [...select.selectedOptions].map((option) => option.value);
    if (!picked.includes(TOGGLE_ALL)) return props.setValues?.(picked);
    // acts as a button, so it's never left chosen
    select.options[select.options.length - 1].selected = false;
    props.setValues?.(allChosen() ? [] : options().map((option) => option.value));
  };

  return (
    <div
      class={[
        "relative",
        values() && "grid",
        values() && !props.fullWidth && "w-36 max-w-full",
        props.fullWidth && "w-full",
        props.class,
      ]}
    >
      <Label for={id} class={props.hideLabel && "sr-only"}>
        {props.label}
      </Label>
      <div
        class={[
          "relative max-w-full",
          values()
            ? "row-start-2 col-start-1 grid"
            : props.trigger || props.fullWidth
              ? "w-full"
              : "w-fit",
        ]}
      >
        <select
          id={id}
          data-bone
          // before it has options, as single selects start with the first chosen
          ref={(select) => {
            $select = select;
            select.multiple = !!untrack(() => values());
          }}
          size={values() && (styled ? 1 : Math.min(options().length + 1, 6))}
          // on a multiple select, setting any value deselects the rest
          {...(values() ? {} : { value: value() })}
          disabled={props.disabled || !options().length}
          name={props.name}
          aria-keyshortcuts={props["aria-keyshortcuts"]}
          aria-invalid={props.error ? "true" : undefined}
          aria-describedby={described(id, props)}
          onKeyDown={onKeyDown}
          // a multiple select opens on an option; from the filter, or between options, stay there
          onFocusIn={({ target, relatedTarget: from }) => {
            if (
              searchable()
              && target instanceof HTMLOptionElement
              && from !== $filter
              && !(from instanceof HTMLOptionElement)
            )
              $filter?.focus();
          }}
          onPointerDown={(event) => reset(event.currentTarget)}
          onChange={onChange}
          class={[
            "[appearance:base-select] max-w-full",
            props.trigger
              ? "border-0 bg-transparent p-0!"
              : [
                  "py-1.25 pl-3 pr-2",
                  "rounded-md border bg-fl-raised dark:bg-transparent text-sm/5 cursor-pointer",
                  props.error ? dangerEdge : "border-fl-border",
                ],
            "not-disabled:hover:bg-fl-hover focus-visible:-outline-offset-1",
            props.trigger && "focus-visible:outline-2 focus-visible:outline-fl-accent",
            "disabled:cursor-default disabled:opacity-50",
            "has-[option[value='']:disabled:checked]:text-fl-subtle",
            // room for its clear button, in place of the chevron
            clearable() && "pr-8",
            // browsers write "2 selected" for several, and ignore the button: drawn over below
            // and size it themselves, so it's stretched to that
            values()
              ? styled
                ? "col-start-1 row-start-1 h-8 py-0! w-full text-transparent!"
                : "col-start-1 row-start-1 w-full py-1"
              : props.trigger
                ? styled
                  ? "h-8 w-full"
                  : "peer absolute inset-0 w-full opacity-0 cursor-pointer"
                : ["h-8 min-w-32", props.fullWidth && "w-full"],
            // replaced by the chevron in the button
            "group [&::picker-icon]:hidden",
            defaultPickerClass,
            props.pickerClass,
            // below unless it doesn't fit, rather than on whichever side has more room
            "open:[&::picker(select)]:[position-try-order:normal] open:[&::picker(select)]:min-w-[anchor-size(width)]",
          ]}
        >
          <button
            type="button"
            inert
            class={[
              props.triggerClass ?? "flex items-center gap-2 w-full min-w-0",
              props.disabled && "cursor-default opacity-50",
            ]}
          >
            {props.trigger ? (
              props.trigger(selected())
            ) : (
              <>
                {/* a row, as the chosen option's icon is copied in with its label */}
                <Show when={props.icon}>
                  {(icon) => <span class={optionIcon}>{icon()()}</span>}
                </Show>
                <selectedcontent class="grow min-w-0 flex items-center gap-2 truncate text-left" />
                <Show when={!clearable()}>
                  <ChevronDown
                    aria-hidden="true"
                    class="size-4 shrink-0 text-fl-subtle transition group-open:rotate-180"
                  />
                </Show>
              </>
            )}
          </button>
          <Show when={!values() && options().length && props.placeholder}>
            <option value="" disabled hidden>
              {props.placeholder}
            </option>
          </Show>
          <Show when={styled && searchable()}>
            <div class="sticky -top-1 -mx-1 -mt-1 mb-1 flex items-center gap-2 px-3 border-b border-fl-border bg-fl-raised text-sm text-fl-fg">
              <Search aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
              {filter()}
            </div>
          </Show>
          <Show when={noMatches()}>
            <p role="status" class="px-3 py-6 text-center text-sm font-normal text-fl-muted">
              No results
            </p>
          </Show>
          <Show when={options().length} fallback={<option value="">{props.empty}</option>}>
            {/* keyed, as replacing the chosen one makes browsers choose the first */}
            <For each={options()} keyed={(option) => option.value}>
              {(option) => (
                <option
                  value={option().value}
                  selected={values()?.includes(option().value) ?? option().value === props.value}
                  hidden={!matches(option())}
                  disabled={option().disabled}
                  // the browser's own list chooses only what's clicked, unless ctrl is held: a click
                  // toggles one, as the styled one's does
                  onMouseDown={(event) => {
                    if (styled || !values() || option().disabled) return;
                    event.preventDefault();
                    toggle(event.currentTarget, !event.currentTarget.selected);
                  }}
                  class={[
                    // the browser's own list has no ticks, so what's chosen is tinted
                    !styled && "checked:bg-fl-tint checked:text-fl-on-tint",
                    // the dropdown's, less its padding
                    "rounded-[calc(var(--radius-lg)-var(--spacing))]",
                    "flex items-center gap-2 px-2 py-1.5 text-sm text-fl-fg cursor-pointer",
                    "disabled:opacity-50 disabled:cursor-default",
                    "not-disabled:hover:bg-fl-hover focus-visible:bg-fl-hover outline-none",
                    "[&::checkmark]:order-1 [&::checkmark]:ml-auto [&::checkmark]:text-fl-accent [&::checkmark]:appearance-none",
                    // what enter chooses from the filter
                    query() && first() === option() && "group-has-[input:focus]:bg-fl-hover",
                    // multiple selects' are checkboxes otherwise
                    "[&::checkmark]:content-['✓'] [&::checkmark]:size-auto [&::checkmark]:m-0 [&::checkmark]:border-0 [&::checkmark]:[font:inherit] not-checked:[&::checkmark]:invisible",
                  ]}
                >
                  <Show when={option().icon}>
                    {(icon) => <span class={optionIcon}>{icon()()}</span>}
                  </Show>
                  {option().label}
                </option>
              )}
            </For>
          </Show>
          <Show when={values() && options().length}>
            <option
              value={TOGGLE_ALL}
              hidden={!!query()}
              // as a button, without ctrl, in the browser's own list
              onMouseDown={(event) => {
                if (styled) return;
                event.preventDefault();
                toggle(event.currentTarget, true);
              }}
              class="sticky -bottom-1 -mx-1 -mb-1 mt-1 px-3 py-2 border-t border-fl-border bg-fl-raised text-sm text-fl-muted cursor-pointer outline-none hover:text-fl-fg focus-visible:text-fl-fg focus-visible:font-medium [&::checkmark]:hidden"
            >
              {allChosen() ? "Clear all" : "Select all"}
            </option>
          </Show>
        </select>
        <Show when={props.trigger && !styled}>
          <div
            aria-hidden="true"
            class={["pointer-events-none", props.triggerClass, props.disabled && "opacity-50"]}
          >
            {props.trigger?.(selected())}
          </div>
        </Show>
        <Show when={values() && styled}>
          <span
            aria-hidden="true"
            class={[
              "pointer-events-none relative col-start-1 row-start-1 h-8 min-w-0 flex items-center gap-2 py-1.25 pl-3 pr-2 border border-transparent text-sm/5",
              clearable() && "pr-8",
              !options().length && "text-fl-subtle",
            ]}
          >
            <Show when={props.icon}>{(icon) => <span class={optionIcon}>{icon()()}</span>}</Show>
            <Show when={!allChosen() && chosen()[0]?.icon}>
              {(icon) => <span class={optionIcon}>{icon()()}</span>}
            </Show>
            <span class="grow truncate">
              {/* all of them is no choice */}
              {allChosen() ? props.placeholder : (chosen()[0]?.label ?? "None")}
            </span>
            <Show when={chosen().length > 1 && !allChosen()}>
              <span class="shrink-0 text-fl-muted">+{chosen().length - 1}</span>
            </Show>
            <Show when={!clearable()}>
              <ChevronDown class="size-4 shrink-0 text-fl-subtle" />
            </Show>
          </span>
        </Show>
        <Show when={clearable()}>
          <Clear label={`Clear ${props.label.toLowerCase()}`} onClick={clear} />
        </Show>
      </div>
      <Notes id={id} hint={props.hint} error={props.error} />
    </div>
  );
}
