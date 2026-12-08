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

import type { Class } from "../types";
import { described, Label, Notes } from "./Field";

declare module "@solidjs/web" {
  namespace JSX {
    interface IntrinsicElements {
      selectedcontent: JSX.HTMLAttributes<HTMLElement>;
    }
  }
}

// the value of the last option of a multiple select, which chooses all or none
const TOGGLE_ALL = "",
  // without it, e.g. in Firefox, a select is the browser's own: unfiltered, and a multiple one
  // is a list a few rows tall, as one row tall it can't open
  styled = typeof CSS !== "undefined" && CSS.supports("appearance", "base-select"),
  // an option's icon or image, a line tall so it centres on its label, and copied into the button
  optionIcon =
    "flex items-center shrink-0 h-lh text-fl-muted [&>svg]:size-4 [&>img]:size-4 [&>img]:rounded-full [&>img]:object-cover";

// a customizable select: designed in css, while the browser keeps keyboard and screen reader support.
// typing filters its options, in place of the browser's jump to the first match
export default function Select(props: {
  label: string;
  // icon, before its label, is any icon or a small image, e.g. a flag
  options: { value: string; label: string; icon?: () => JSX.Element; disabled?: boolean }[];
  value?: string;
  setValue?: (value: string) => void;
  // given instead, for choosing any number of options
  values?: string[];
  setValues?: (values: string[]) => void;
  // shown, disabled, when there's nothing to choose
  empty?: string;
  // whether an option's label matches what's typed: by default, if it contains it, ignoring case
  match?: (query: string, label: string) => boolean;
  // shown until something is chosen, rather than defaulting to the first option
  placeholder?: string;
  // for a select whose purpose is clear from where it sits, e.g. in a table row
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  disabled?: boolean;
  name?: string;
  class?: Class;
}) {
  const id = createUniqueId(),
    [query, setQuery] = createSignal(""),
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
    matches = (option: (typeof props.options)[number]) => matching().has(option),
    values = createMemo(() => props.values),
    chosen = createMemo(() => options().filter(({ value }) => values()?.includes(value))),
    allChosen = () => chosen().length === options().length,
    first = createMemo(() => options().find((option) => !option.disabled && matches(option))),
    noMatches = () => !!query() && !matching().size,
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
      if (!styled) return;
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
    const picked = [...select.selectedOptions].map((option) => option.value),
      all = options().map((option) => option.value);
    if (!picked.includes(TOGGLE_ALL)) return props.setValues?.(picked);
    // acts as a button, so it's never left chosen
    select.options[select.options.length - 1].selected = false;
    props.setValues?.(allChosen() ? [] : all);
  };

  return (
    <div class={["relative", values() && "grid w-36 max-w-full", props.class]}>
      <Label for={id} class={props.hideLabel && "sr-only"}>
        {props.label}
      </Label>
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
        aria-invalid={props.error ? "true" : undefined}
        aria-describedby={described(id, props)}
        onKeyDown={onKeyDown}
        // a multiple select opens on an option; from the filter, or between options, stay there
        onFocusIn={({ target, relatedTarget: from }) => {
          if (
            target instanceof HTMLOptionElement
            && from !== $filter
            && !(from instanceof HTMLOptionElement)
          )
            $filter?.focus();
        }}
        onPointerDown={(event) => reset(event.currentTarget)}
        onChange={onChange}
        class={[
          "[appearance:base-select] max-w-full py-1.25 pl-3 pr-2",
          "rounded-md border border-fl-border bg-fl-raised dark:bg-transparent text-sm/5 cursor-pointer",
          "not-disabled:hover:bg-fl-hover focus-visible:-outline-offset-1",
          "disabled:cursor-default disabled:opacity-50",
          "has-[option[value='']:disabled:checked]:text-fl-subtle",
          props.error && "ring-1 ring-fl-danger",
          // browsers write "2 selected" for several, and ignore the button: drawn over below
          // and size it themselves, so it's stretched to that
          values()
            ? styled
              ? "row-start-2 col-start-1 py-0! w-full text-transparent!"
              : "row-start-2 col-start-1 w-full py-1"
            : "min-w-32",
          // replaced by the chevron in the button
          "group [&::picker-icon]:hidden",
          // the dropdown, in the top layer
          // below unless it doesn't fit, rather than on whichever side has more room
          "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1",
          "open:[&::picker(select)]:[position-try-order:normal]",
          // as a Menu's: in from 95%, faded and from above; out to 95%, faded
          "open:[&::picker(select)]:animate-menu-in [&::picker(select)]:opacity-0 [&::picker(select)]:scale-95",
          "open:[&::picker(select)]:opacity-100 open:[&::picker(select)]:scale-100",
          "[&::picker(select)]:transition-[opacity,scale,display,overlay] [&::picker(select)]:transition-discrete",
          "[&::picker(select)]:duration-100 [&::picker(select)]:ease-[ease]",
          "motion-reduce:[&::picker(select)]:animate-none motion-reduce:[&::picker(select)]:transition-none",
          // an overlay: a ring and a shadow, rather than a border
          "[&::picker(select)]:p-1 [&::picker(select)]:rounded-lg [&::picker(select)]:border-0",
          "[&::picker(select)]:ring [&::picker(select)]:ring-fl-border [&::picker(select)]:bg-fl-raised",
          "[&::picker(select)]:shadow-xs dark:[&::picker(select)]:shadow-md open:[&::picker(select)]:min-w-[anchor-size(width)]",
        ]}
      >
        <button type="button" class="flex items-center gap-2 w-full min-w-0">
          {/* a row, as the chosen option's icon is copied in with its label */}
          <selectedcontent class="grow min-w-0 flex items-center gap-2 truncate text-left" />
          <ChevronDown
            aria-hidden="true"
            class="size-4 shrink-0 text-fl-subtle transition group-open:rotate-180"
          />
        </button>
        <Show when={!values() && options().length && props.placeholder}>
          <option value="" disabled hidden>
            {props.placeholder}
          </option>
        </Show>
        <Show when={styled}>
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
      <Show when={values() && styled}>
        <span
          aria-hidden="true"
          class={[
            "pointer-events-none relative row-start-2 col-start-1 min-w-0 flex items-center gap-2 py-1.25 pl-3 pr-2 border border-transparent text-sm/5",
            !options().length && "text-fl-subtle",
          ]}
        >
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
          <ChevronDown class="size-4 shrink-0 text-fl-subtle" />
        </span>
      </Show>
      <Notes id={id} hint={props.hint} error={props.error} />
    </div>
  );
}
