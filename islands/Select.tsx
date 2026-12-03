import ChevronDown from "@lucide/solid/icons/chevron-down";
import Search from "@lucide/solid/icons/search";
import { match } from "psyche";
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
import Label from "./Label";

declare module "@solidjs/web" {
  namespace JSX {
    interface IntrinsicElements {
      selectedcontent: JSX.HTMLAttributes<HTMLElement>;
    }
  }
}

// the value of the last option of a multiple select, which chooses all or none
const TOGGLE_ALL = "";

// a customizable select: designed in css, while the browser keeps keyboard and screen reader support.
// typing filters its options, in place of the browser's jump to the first match
export default function Select(props: {
  label: string;
  options: { value: string; label: string; disabled?: boolean }[];
  value?: string;
  setValue?: (value: string) => void;
  // given instead, for choosing any number of options
  values?: string[];
  setValues?: (values: string[]) => void;
  // shown, disabled, when there's nothing to choose
  empty?: string;
  // shown until something is chosen, rather than defaulting to the first option
  placeholder?: string;
  // for a select whose purpose is clear from where it sits, e.g. in a table row
  hideLabel?: boolean;
  class?: Class;
}) {
  const id = createUniqueId(),
    [query, setQuery] = createSignal(""),
    matches = (label: string) => !query() || match(query(), label).score > 0,
    // props may be worked out again each time they're read
    options = createMemo(() => props.options),
    values = createMemo(() => props.values),
    chosen = createMemo(() => options().filter(({ value }) => values()?.includes(value))),
    allChosen = () => chosen().length === options().length,
    first = createMemo(() => options().find((option) => !option.disabled && matches(option.label))),
    noMatches = () => !!query() && !options().some((option) => matches(option.label)),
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
      class="grow w-0 min-w-28 py-2 text-sm/5 bg-transparent font-mono font-normal outline-none placeholder-shown:font-sans placeholder:text-sp-subtle"
    />
  );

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
        size={values() && 1}
        // on a multiple select, setting any value deselects the rest
        {...(values() ? {} : { value: value() })}
        disabled={!options().length}
        onKeyDown={onKeyDown}
        // a multiple select opens on an option; from the filter, or between options, stay there
        onFocusIn={({ target, relatedTarget: from }) => {
          if (target instanceof HTMLOptionElement && from !== $filter) {
            if (!(from instanceof HTMLOptionElement)) $filter?.focus();
          }
        }}
        onPointerDown={(event) => reset(event.currentTarget)}
        onChange={onChange}
        class={[
          "[appearance:base-select] max-w-full py-1.25 pl-3 pr-2",
          "rounded-md border border-sp-border bg-sp-raised dark:bg-transparent text-sm/5 cursor-pointer",
          "hover:bg-sp-hover focus-visible:-outline-offset-1",
          "disabled:cursor-default disabled:text-sp-subtle disabled:hover:bg-transparent",
          "has-[option[value='']:disabled:checked]:text-sp-subtle",
          // browsers write "2 selected" for several, and ignore the button: drawn over below
          // and size it themselves, so it's stretched to that
          values() ? "row-start-2 col-start-1 py-0! w-full text-transparent!" : "min-w-32",
          // replaced by the chevron in the button
          "group [&::picker-icon]:hidden",
          // the dropdown, in the top layer
          // below unless it doesn't fit, rather than on whichever side has more room
          "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1",
          "open:[&::picker(select)]:[position-try-order:normal]",
          // an overlay: a ring and a shadow, rather than a border
          "[&::picker(select)]:p-1 [&::picker(select)]:rounded-lg [&::picker(select)]:border-0",
          "[&::picker(select)]:ring [&::picker(select)]:ring-sp-border [&::picker(select)]:bg-sp-raised",
          "[&::picker(select)]:shadow-xs dark:[&::picker(select)]:shadow-md open:[&::picker(select)]:min-w-[anchor-size(width)]",
        ]}
      >
        <button type="button" class="flex items-center gap-2 w-full min-w-0">
          <selectedcontent class="grow min-w-0 truncate text-left" />
          <ChevronDown
            aria-hidden="true"
            class="size-4 shrink-0 text-sp-subtle transition group-open:rotate-180"
          />
        </button>
        <Show when={!values() && options().length && props.placeholder}>
          <option value="" disabled hidden>
            {props.placeholder}
          </option>
        </Show>
        <div class="sticky -top-1 -mx-1 -mt-1 mb-1 flex items-center gap-2 px-3 border-b border-sp-border bg-sp-raised text-sm text-sp-fg">
          <Search aria-hidden="true" class="size-4 shrink-0 text-sp-subtle" />
          {filter()}
        </div>
        <Show when={noMatches()}>
          <p role="status" class="px-3 py-6 text-center text-sm font-normal text-sp-muted">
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
                hidden={!matches(option().label)}
                disabled={option().disabled}
                class={[
                  // the dropdown's, less its padding
                  "rounded-[calc(var(--radius-lg)-var(--spacing))]",
                  "flex items-center gap-2 px-2 py-1.5 text-sm text-sp-fg cursor-pointer",
                  "disabled:text-sp-subtle disabled:cursor-default disabled:hover:bg-transparent",
                  "hover:bg-sp-hover focus-visible:bg-sp-hover outline-none checked:font-medium",
                  "[&::checkmark]:order-1 [&::checkmark]:ml-auto [&::checkmark]:text-sp-accent [&::checkmark]:appearance-none",
                  // what enter chooses from the filter
                  query() && first() === option() && "group-has-[input:focus]:bg-sp-hover",
                  // multiple selects' are checkboxes otherwise
                  "[&::checkmark]:content-['✓'] [&::checkmark]:size-auto [&::checkmark]:m-0 [&::checkmark]:border-0 [&::checkmark]:[font:inherit] not-checked:[&::checkmark]:invisible",
                ]}
              >
                {option().label}
              </option>
            )}
          </For>
        </Show>
        <Show when={values() && options().length}>
          <option
            value={TOGGLE_ALL}
            hidden={!!query()}
            class="sticky -bottom-1 -mx-1 -mb-1 mt-1 px-3 py-2 border-t border-sp-border bg-sp-raised text-sm text-sp-muted cursor-pointer outline-none hover:text-sp-fg focus-visible:text-sp-fg focus-visible:font-medium [&::checkmark]:hidden"
          >
            {allChosen() ? "Clear all" : "Select all"}
          </option>
        </Show>
      </select>
      <Show when={values()}>
        <span
          aria-hidden="true"
          class={[
            "pointer-events-none relative row-start-2 col-start-1 min-w-0 flex items-center gap-2 py-1.25 pl-3 pr-2 border border-transparent text-sm/5",
            !options().length && "text-sp-subtle",
          ]}
        >
          <span class="grow truncate">
            {/* all of them is no choice */}
            {allChosen() ? props.placeholder : (chosen()[0]?.label ?? "None")}
          </span>
          <Show when={chosen().length > 1 && !allChosen()}>
            <span class="shrink-0 text-sp-muted">+{chosen().length - 1}</span>
          </Show>
          <ChevronDown class="size-4 shrink-0 text-sp-subtle" />
        </span>
      </Show>
    </div>
  );
}
