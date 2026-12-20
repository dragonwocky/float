import { CheckIcon } from "@solar-icons/solid-v2/bold/check";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import type { JSX } from "@solidjs/web";
import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  For,
  omit,
  Show,
  untrack,
} from "solid-js";

import { togglePopover } from "../calendar";
import { useLocale } from "../locale";
import {
  activeRowClass,
  disabledBacking,
  emptyClass,
  emptyTextClass,
  fieldInset,
  filterClass,
  groupHeadingClass,
  inputClass,
  listPad,
  rowClass,
} from "../styles";
import type { Class } from "../types";
import Clear from "./Clear";
import Field, { described, type FieldProps } from "./Field";
import Icon from "./Icon";
import { Panel } from "./Popover";
import ScrollArea from "./ScrollArea";

// without it, e.g. in Firefox, Select draws its own, as the browser's can't be filtered
const styled = typeof CSS !== "undefined" && CSS.supports("appearance", "base-select");
// an option's ::checkmark can't hold an element, so CheckIcon is drawn as an image
const tick = styled
  ? `url("data:image/svg+xml,${encodeURIComponent(((<CheckIcon isolated />) as Element).outerHTML)}")`
  : undefined;

// drawn and animated as a Menu is
const pickerClass = [
  "[&::picker(select)]:[appearance:base-select] [&::picker(select)]:my-1",
  // from 95%, faded and from above; out to 95%, faded
  "open:[&::picker(select)]:animate-menu-in [&::picker(select)]:opacity-0 [&::picker(select)]:scale-95",
  "open:[&::picker(select)]:opacity-100 open:[&::picker(select)]:scale-100",
  "[&::picker(select)]:transition-[opacity,scale,display,overlay] [&::picker(select)]:transition-discrete",
  "[&::picker(select)]:duration-100 [&::picker(select)]:ease-[ease]",
  "motion-reduce:[&::picker(select)]:animate-none motion-reduce:[&::picker(select)]:transition-none",
  // an overlay, ringed as a Menu is; a column, so its filter and select all stay put
  "open:[&::picker(select)]:flex [&::picker(select)]:flex-col [&::picker(select)]:overflow-hidden",
  "[&::picker(select)]:p-0 [&::picker(select)]:rounded-lg [&::picker(select)]:border-0",
  "[&::picker(select)]:ring [&::picker(select)]:ring-fl-border [&::picker(select)]:bg-fl-raised",
  "[&::picker(select)]:shadow-xs dark:[&::picker(select)]:shadow-md",
];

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
  // the heading it's listed under, with the others of its group, in the order each first appears
  group?: string;
};

// a multiple select's last option, which chooses all of them or none
const TOGGLE_ALL = "";

// a letter, digit or symbol, not a shortcut
const typing = (event: KeyboardEvent) =>
  event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey;

// a line tall, so it centres on its label; copied into the button with it
const optionIcon =
  "flex items-center shrink-0 h-lh text-fl-muted [&>svg]:size-4 [&>img]:size-4 [&>img]:rounded-full [&>img]:object-cover";

// a customizable select, so the browser keeps its keyboard and screen reader support; drawn as a
// button and listbox where it can't be styled, to look and work the same
export default function Select(
  props: FieldProps & {
    /**
     * What can be chosen. `icon` returns an icon, or a small `<img>`, e.g. a flag, shown before the
     * label, and in the button once it's chosen. `group` lists it under that heading, with the rest
     * of its group, in the order each group first appears.
     */
    options: Option[];
    /** The chosen option, for picking one. */
    value?: string;
    /** Called when one is chosen. */
    setValue?: (value: string) => void;
    /** Given instead of `value`, for picking any number of options. */
    values?: string[];
    /** Called as they're picked. */
    setValues?: (values: string[]) => void;
    /**
     * What the clear button restores in a multi-select; use "all" for filters.
     * @default "none"
     */
    clearTo?: "all" | "none";
    /**
     * Drawn in place of the field, e.g. a sidebar item, styled by you; hover it with
     * `group-hover:`, as the select is the group.
     */
    trigger?: (selected: Option | undefined) => JSX.Element;
    /**
     * Opens its options above it, e.g. at the foot of a sidebar; below by default. Either flips
     * where there's no room.
     */
    side?: "above";
    /** Keyboard shortcuts that open or change the select. */
    "aria-keyshortcuts"?: string;
    /**
     * Shown, disabled, when there are no options.
     * @default "Nothing to show."
     */
    empty?: string;
    /**
     * Whether a option's label matches what's typed, e.g. a fuzzy match.
     * @default contains, ignoring case
     */
    match?: (query: string, label: string) => boolean;
    /** Shown until one is chosen, rather than choosing the first. */
    placeholder?: string;
    /** Before its label, e.g. a filter icon that says what it picks. */
    icon?: () => JSX.Element;
    /** Fades it to half. It's disabled when there are no options, too. */
    disabled?: boolean;
    /** The name submitted with a form. */
    name?: string;
    /** On its wrapper. */
    class?: Class;
  },
) {
  const words = useLocale();
  const id = createUniqueId(),
    [query, setQuery] = createSignal(""),
    // filtered past a dozen, which read at a glance; fewer keep the browser's type to jump
    searchable = () => props.options.length > 12,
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
    // the options under each group's heading, in the order each first appears; those without
    // one first, under none
    sections = createMemo(() => {
      const by = new Map<string | undefined, Option[]>([[undefined, []]]);
      for (const option of options()) {
        if (!by.has(option.group)) by.set(option.group, []);
        by.get(option.group)!.push(option);
      }
      return [...by].map(([label, options]) => ({ label, options }));
    }),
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
    empty = () => props.empty ?? words.nothingToShow,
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
      if (!searchable()) return;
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
      aria-label={words.filterOptions}
      placeholder={words.typeToFilter}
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
      class={filterClass}
    />
  );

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

  // a multi-select's choice: the first, and how many more
  const summary = () => (
    <>
      <Show when={props.icon}>{(icon) => <span class={optionIcon}>{icon()()}</span>}</Show>
      <Show when={!allChosen() && chosen()[0]?.icon}>
        {(icon) => <span class={optionIcon}>{icon()()}</span>}
      </Show>
      <span class="grow truncate text-left">
        {/* all of them is no choice */}
        {allChosen() ? props.placeholder : (chosen()[0]?.label ?? words.none)}
      </span>
      <Show when={chosen().length > 1 && !allChosen()}>
        <span class="shrink-0 text-fl-muted">+{chosen().length - 1}</span>
      </Show>
      <Show when={!clearable()}>
        <AltArrowDownIcon aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
      </Show>
    </>
  );
  // the field's box, or a custom trigger's, styled or drawn
  const fieldClass = () =>
    props.trigger
      ? "border-0 bg-transparent p-0!"
      : [inputClass(props.error), fieldInset, "py-2.25 pr-2 text-sm/5 cursor-pointer"];

  // where the browser can't style a select: a button over a listbox, chosen from as a styled one
  // is, with its filter, ticks and select all
  const [active, setActive] = createSignal<Option>();
  let $button: HTMLButtonElement | undefined,
    $popover: HTMLElement | undefined,
    typed = "",
    typedAt = 0;
  const listed = createMemo(() => options().filter((option) => matches(option))),
    optionId = (option: Option) => `${id}-option-${options().indexOf(option)}`,
    isChosen = (option: Option) =>
      values() ? values()!.includes(option.value) : option.value === props.value,
    // centred as it opens, e.g. a year among a century's; then only into view, as the keys move
    show = (option: Option | undefined, block: ScrollLogicalPosition = "nearest") => {
      setActive(option);
      if (option) document.getElementById(optionId(option))?.scrollIntoView({ block });
    },
    // by one, wrapping, skipping those that can't be chosen
    move = (by: number) => {
      const enabled = listed().filter((option) => !option.disabled),
        at = enabled.indexOf(active()!);
      if (!enabled.length) return;
      show(
        enabled[
          at === -1
            ? by > 0
              ? 0
              : enabled.length - 1
            : (at + by + enabled.length) % enabled.length
        ],
      );
    },
    pick = (option: Option | undefined) => {
      if (!option || option.disabled) return;
      const all = values();
      if (all)
        return props.setValues?.(
          all.includes(option.value)
            ? all.filter((one) => one !== option.value)
            : [...all, option.value],
        );
      if (option.value !== props.value) props.setValue?.(option.value);
      $popover?.hidePopover();
    },
    // to the next option starting with what's typed, as a native select's type to jump finds it
    jump = (event: KeyboardEvent) => {
      typed = event.timeStamp - typedAt > 500 ? event.key : typed + event.key;
      typedAt = event.timeStamp;
      const enabled = listed().filter((option) => !option.disabled),
        at = enabled.indexOf(active() ?? enabled.find(isChosen)!),
        // a key again moves on; more of a word stays put while it still matches
        from = typed.length === 1 ? at + 1 : Math.max(at, 0);
      show(
        [...enabled.slice(from), ...enabled.slice(0, from)].find((option) =>
          option.label.toLowerCase().startsWith(typed.toLowerCase()),
        ) ?? active(),
      );
    },
    // arrows move through what's listed, enter chooses; escape and tab are the popover's
    onListKeyDown = (event: KeyboardEvent) => {
      if (event.target !== $filter && typing(event)) jump(event);
      else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        move(event.key === "ArrowDown" ? 1 : -1);
      } else if (event.key === "Enter") {
        event.preventDefault();
        pick(active());
      }
    };
  const drawnOption = (option: () => Option) => (
    <div
      id={optionId(option())}
      role="option"
      aria-selected={isChosen(option()) ? "true" : "false"}
      aria-disabled={option().disabled ? "true" : undefined}
      hidden={!matches(option())}
      // keeps focus in the filter
      onPointerDown={(event) => event.preventDefault()}
      onPointerMove={() => !option().disabled && setActive(option())}
      onClick={() => pick(option())}
      class={[
        rowClass,
        "text-fl-fg aria-disabled:opacity-50 aria-disabled:cursor-default",
        active() === option() && activeRowClass,
      ]}
    >
      <Show when={option().icon}>{(icon) => <span class={optionIcon}>{icon()()}</span>}</Show>
      <span class="grow">{option().label}</span>
      <Icon tone="accent" class={!isChosen(option()) && "invisible"}>
        <CheckIcon />
      </Icon>
    </div>
  );
  const drawn = () => (
    <>
      <button
        ref={(el) => ($button = el)}
        id={id}
        type="button"
        data-bone
        // a field's box, drawn bare in an editor's row
        data-field={props.trigger ? undefined : ""}
        disabled={props.disabled || !options().length}
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-controls={`${id}-list`}
        aria-keyshortcuts={props["aria-keyshortcuts"]}
        aria-invalid={props.error ? "true" : undefined}
        aria-describedby={described(id, props)}
        commandfor={`${id}-popover`}
        command="toggle-popover"
        onClick={() => togglePopover($popover)}
        onKeyDown={(event) => {
          const types = typing(event);
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && !types) return;
          if (!types) event.preventDefault();
          $popover?.showPopover();
          // now, not as it opens, so the letter lands in the filter, or jumps to its option
          if (types && searchable()) $filter?.focus();
          else if (types) jump(event);
        }}
        style={{ "anchor-name": `--${id}` }}
        class={[
          "flex items-center gap-2 max-w-full",
          fieldClass(),
          props.trigger
            ? "group w-full min-w-0 rounded-md cursor-pointer focus-visible:outline-2 outline-fl-accent"
            : ["h-10 min-w-32", values() && "w-full"],
          "focus-visible:-outline-offset-1 disabled:cursor-default disabled:opacity-50",
          clearable() && "pr-8",
        ]}
      >
        {props.trigger ? (
          props.trigger(selected())
        ) : values() ? (
          summary()
        ) : (
          <>
            <Show when={props.icon}>{(icon) => <span class={optionIcon}>{icon()()}</span>}</Show>
            <Show when={selected()?.icon}>
              {(icon) => <span class={optionIcon}>{icon()()}</span>}
            </Show>
            <span class={["grow min-w-0 truncate text-left", !selected() && "text-fl-subtle"]}>
              {selected()?.label ?? (options().length ? props.placeholder : empty())}
            </span>
            <Show when={!clearable()}>
              <AltArrowDownIcon aria-hidden="true" class="size-4 shrink-0 text-fl-subtle" />
            </Show>
          </>
        )}
      </button>
      {/* what a form submits, as a select's name would */}
      <Show when={props.name}>
        <For each={values() ?? (props.value ? [props.value] : [])}>
          {(value) => <input type="hidden" name={props.name} value={value} />}
        </For>
      </Show>
      <Panel
        ref={(el) => ($popover = el)}
        id={`${id}-popover`}
        anchor={`--${id}`}
        trigger={() => $button}
        dropdown
        side={props.side}
        onToggle={(open) => {
          if (open) {
            // what typing to open it found, or the chosen option
            show(
              active()
                ?? options().find((option) => isChosen(option) && matches(option))
                ?? first(),
              "center",
            );
            // without scrolling back up to the filter, above the chosen option
            ($filter ?? $popover?.querySelector<HTMLElement>("[role=listbox]"))?.focus({
              preventScroll: true,
            });
            return;
          }
          // a filter doesn't outlast the dropdown it was typed into
          setQuery("");
          setActive(undefined);
          if (
            !document.activeElement
            || document.activeElement === document.body
            || $popover?.contains(document.activeElement)
          )
            $button?.focus();
        }}
        // a column: the filter and select all stay put, and the options scroll between them
        class={["max-h-80 open:flex flex-col", props.trigger && "min-w-48"]}
      >
        <Show when={searchable()}>
          <input
            ref={(el) => ($filter = el)}
            role="combobox"
            aria-label={words.filterOptions}
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={active() ? optionId(active()!) : undefined}
            placeholder={words.typeToFilter}
            spellcheck="false"
            autocomplete="off"
            value={query()}
            onInput={(event) => {
              setQuery(event.currentTarget.value);
              show(first());
            }}
            onKeyDown={onListKeyDown}
            class={filterClass}
          />
        </Show>
        <ScrollArea class="min-h-0" content={listPad}>
          <div
            id={`${id}-list`}
            role="listbox"
            aria-label={props.label}
            aria-multiselectable={values() ? "true" : undefined}
            // focused, with nothing to filter, so the keys reach it
            tabindex={searchable() ? undefined : 0}
            aria-activedescendant={!searchable() && active() ? optionId(active()!) : undefined}
            onKeyDown={onListKeyDown}
            class="outline-none"
          >
            <For each={sections()} keyed={(section) => section.label ?? ""}>
              {(section) => (
                <Show
                  when={section().label}
                  fallback={
                    <For each={section().options} keyed={(option) => option.value}>
                      {(option) => drawnOption(option)}
                    </For>
                  }
                >
                  {(label) => (
                    <div
                      role="group"
                      aria-label={label()}
                      hidden={!section().options.some(matches)}
                    >
                      <div aria-hidden="true" class={groupHeadingClass}>
                        {label()}
                      </div>
                      <For each={section().options} keyed={(option) => option.value}>
                        {(option) => drawnOption(option)}
                      </For>
                    </div>
                  )}
                </Show>
              )}
            </For>
          </div>
          <Show when={noMatches()}>
            <p role="status" class={[emptyClass, emptyTextClass]}>
              {words.noResults}
            </p>
          </Show>
        </ScrollArea>
        <Show when={values() && options().length && !query()}>
          <button
            type="button"
            onClick={() =>
              props.setValues?.(allChosen() ? [] : options().map((option) => option.value))
            }
            class="shrink-0 w-full text-left px-[calc(var(--fl-list-pad)+var(--fl-option-pad))] py-2 border-t border-fl-border bg-fl-raised text-sm text-fl-muted cursor-pointer outline-none hover:text-fl-fg focus-visible:text-fl-fg focus-visible:font-medium"
          >
            {allChosen() ? words.clearAll : words.selectAll}
          </button>
        </Show>
      </Panel>
    </>
  );

  const styledOption = (option: () => Option) => (
    <option
      value={option().value}
      selected={values()?.includes(option().value) ?? option().value === props.value}
      hidden={!matches(option())}
      disabled={option().disabled}
      class={[
        rowClass,
        "text-fl-fg disabled:opacity-50 disabled:cursor-default",
        "not-disabled:hover:bg-fl-selected focus-visible:bg-fl-selected",
        "forced-colors:focus-visible:outline-solid forced-colors:focus-visible:outline-2 forced-colors:focus-visible:-outline-offset-2 forced-colors:focus-visible:outline-[Highlight]",
        // what enter chooses from the filter
        query() && first() === option() && "group-has-[input:focus]:bg-fl-selected",
        // a tick at its end, CheckIcon as a mask, as a multiple select lays out only an option's text
        "[&::checkmark]:order-1 [&::checkmark]:ml-auto [&::checkmark]:appearance-none [&::checkmark]:content-['']",
        "[&::checkmark]:size-[1.15em] [&::checkmark]:m-0 [&::checkmark]:border-0 [&::checkmark]:bg-fl-accent [&::checkmark]:[mask:var(--fl-tick)_center/contain_no-repeat] not-checked:[&::checkmark]:invisible",
      ]}
    >
      <Show when={option().icon}>{(icon) => <span class={optionIcon}>{icon()()}</span>}</Show>
      {option().label}
    </option>
  );

  return (
    // its own id, as its trigger, dropdown and clear button are tied to it too
    <Field
      {...omit(props, "disabled")}
      id={id}
      class={["relative", values() && "grid", values() && "w-36 max-w-full", props.class]}
    >
      {() => (
        <div
          class={[
            "relative max-w-full",
            !props.trigger && disabledBacking,
            values() ? "row-start-2 col-start-1 grid" : props.trigger ? "w-full" : "w-fit",
          ]}
        >
          <Show when={styled} fallback={drawn()}>
            <select
              id={id}
              data-bone
              data-field={props.trigger ? undefined : ""}
              style={{ "--fl-tick": tick }}
              // before it has options, as single selects start with the first chosen
              ref={(select) => {
                $select = select;
                select.multiple = !!untrack(() => values());
              }}
              // one row tall, so it opens
              size={values() && 1}
              // on a multiple select, setting any value deselects the rest
              {...(values() ? {} : { value: value() })}
              disabled={props.disabled || !options().length}
              name={props.name}
              aria-keyshortcuts={props["aria-keyshortcuts"]}
              aria-invalid={props.error ? "true" : undefined}
              aria-describedby={described(id, props)}
              onKeyDown={onKeyDown}
              // a multiple select opens on an option; from the filter, or between options, stay there
              onFocusIn={({ currentTarget: select, target, relatedTarget: from }) => {
                // opened: its chosen option centred, e.g. a year among a century's, a frame on,
                // once the picker's laid out, as the browser opens it at the top or the filter
                if (!(from instanceof Node && select.contains(from)))
                  requestAnimationFrame(() =>
                    select.querySelector("option:checked")?.scrollIntoView({ block: "center" }),
                  );
                if (
                  searchable()
                  && target instanceof HTMLOptionElement
                  && from !== $filter
                  && !(from instanceof HTMLOptionElement)
                )
                  $filter?.focus({ preventScroll: true });
              }}
              onPointerDown={(event) => reset(event.currentTarget)}
              onChange={onChange}
              class={[
                "[appearance:base-select] max-w-full",
                fieldClass(),
                props.trigger && "not-disabled:hover:bg-fl-hover",
                "focus-visible:-outline-offset-1",
                props.trigger && "focus-visible:outline-2 focus-visible:outline-fl-accent",
                "disabled:cursor-default disabled:opacity-50",
                "has-[option[value='']:disabled:checked]:text-fl-subtle",
                // room for its clear button, in place of the chevron
                clearable() && "pr-8",
                // browsers write "2 selected" for several, and ignore the button: drawn over below
                // and size it themselves, so it's stretched to that
                values()
                  ? "col-start-1 row-start-1 h-10 py-0! w-full text-transparent!"
                  : props.trigger
                    ? // as tall as its own button, e.g. a Sidebar link's, with its corners, and no
                      // wider than its box, as safari would have it
                      "w-full min-w-0 rounded-md"
                    : "h-10 min-w-32",
                // replaced by the chevron in the button
                "group [&::picker-icon]:hidden",
                pickerClass,
                // below unless it doesn't fit, rather than on whichever side has more room
                props.side === "above"
                  ? "[&::picker(select)]:[position-area:block-start] [&::picker(select)]:[position-try-fallbacks:flip-block] [&::picker(select)]:[--fl-slide:0.5rem]"
                  : "open:[&::picker(select)]:[position-try-order:normal]",
                "open:[&::picker(select)]:min-w-[anchor-size(width)]",
                // past a small trigger, as wide as a Menu
                props.trigger && "open:[&::picker(select)]:min-w-48",
              ]}
            >
              <button
                type="button"
                inert
                class={[
                  props.trigger ? "w-full min-w-0" : "flex items-center gap-2 w-full min-w-0",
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
                      <AltArrowDownIcon
                        aria-hidden="true"
                        class="size-4 shrink-0 text-fl-subtle transition motion-reduce:transition-none group-open:rotate-180"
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
              <Show when={searchable()}>{filter()}</Show>
              {/* the options scroll between the filter and select all, which stay put */}
              <ScrollArea class="min-h-0" content={listPad}>
                <Show when={noMatches()}>
                  <p role="status" class={[emptyClass, emptyTextClass]}>
                    {words.noResults}
                  </p>
                </Show>
                <Show when={options().length} fallback={<option value="">{empty()}</option>}>
                  {/* keyed, as replacing the chosen one makes browsers choose the first */}
                  <For each={sections()} keyed={(section) => section.label ?? ""}>
                    {(section) => (
                      <Show
                        when={section().label}
                        fallback={
                          <For each={section().options} keyed={(option) => option.value}>
                            {(option) => styledOption(option)}
                          </For>
                        }
                      >
                        {(label) => (
                          <optgroup label={label()} hidden={!section().options.some(matches)}>
                            <legend class={groupHeadingClass}>{label()}</legend>
                            <For each={section().options} keyed={(option) => option.value}>
                              {(option) => styledOption(option)}
                            </For>
                          </optgroup>
                        )}
                      </Show>
                    )}
                  </For>
                </Show>
              </ScrollArea>
              <Show when={values() && options().length}>
                <option
                  value={TOGGLE_ALL}
                  hidden={!!query()}
                  class="shrink-0 px-[calc(var(--fl-list-pad)+var(--fl-option-pad))] py-2 border-t border-fl-border bg-fl-raised text-sm text-fl-muted cursor-pointer outline-none hover:text-fl-fg focus-visible:text-fl-fg focus-visible:font-medium [&::checkmark]:hidden"
                >
                  {allChosen() ? words.clearAll : words.selectAll}
                </option>
              </Show>
            </select>
            {/* browsers write "2 selected" for several, so it's drawn over */}
            <Show when={values()}>
              <span
                aria-hidden="true"
                class={[
                  "pointer-events-none relative col-start-1 row-start-1 h-10 min-w-0 flex items-center gap-2 py-2.25 pr-2 border border-transparent text-sm/5",
                  fieldInset,
                  clearable() && "pr-8",
                  !options().length && "text-fl-subtle",
                ]}
              >
                {summary()}
              </span>
            </Show>
          </Show>
          <Show when={clearable()}>
            <Clear label={words.clear(props.label)} onClick={clear} />
          </Show>
        </div>
      )}
    </Field>
  );
}
