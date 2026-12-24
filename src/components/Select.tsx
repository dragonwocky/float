import { CheckIcon } from "@solar-icons/solid-v2/bold/check";
import { AltArrowDownIcon } from "@solar-icons/solid-v2/linear/alt-arrow-down";
import type { JSX } from "@solidjs/web";
import { createMemo, createSignal, createUniqueId, flush, For, omit, Show } from "solid-js";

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
import Field, { described, type FieldProps, focusInvalid } from "./Field";
import Icon from "./Icon";
import { Panel } from "./Popover";
import ScrollArea from "./ScrollArea";

type Option = {
  value: string;
  label: string;
  icon?: () => JSX.Element;
  disabled?: boolean;
  // the heading it's listed under, with the others of its group, in the order each first appears
  group?: string;
};

// a letter, digit or symbol, not a shortcut
const typing = (event: KeyboardEvent) =>
  event.key.length === 1 && event.key !== " " && !event.ctrlKey && !event.metaKey && !event.altKey;

// a line tall, so it centres on its label
const optionIcon =
  "flex items-center shrink-0 h-lh text-fl-muted [&>svg]:size-4 [&>img]:size-4 [&>img]:rounded-full [&>img]:object-cover";

// a button over a listbox, as only some browsers let their own be styled and filtered
// shortcut: move to a styled <select>, for its keyboard and mobile support, once browsers have it:
// https://caniuse.com/customizable-select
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
    /**
     * Something must be chosen, other than an option whose value is empty, for its form to be
     * submitted. Without a `placeholder`, its first option already is.
     */
    required?: boolean;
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
    // its own until they're given again, so one without setValue still changes, e.g. in a form
    [value, setOwnValue] = createSignal(() => props.value),
    [values, setOwnValues] = createSignal(() => props.values),
    setValue = (next: string) => {
      setOwnValue(next);
      props.setValue?.(next);
    },
    setValues = (next: string[]) => {
      setOwnValues(next);
      props.setValues?.(next);
    },
    // filtered past a dozen, which read at a glance; fewer are jumped to as they're typed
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
    chosen = createMemo(() => options().filter(({ value }) => values()?.includes(value))),
    selected = createMemo(() =>
      values()
        ? chosen()[0]
        : (options().find((option) => option.value === value())
          ?? (!props.placeholder ? options()[0] : undefined)),
    ),
    missing = () => !!props.required && (values() ? !chosen().length : !selected()?.value),
    // once its form's been submitted without it
    [refused, setRefused] = createSignal(false),
    error = () => props.error ?? (refused() && missing() ? words.required : undefined),
    allChosen = () => chosen().length === options().length,
    // those the keys move through
    enabled = createMemo(() => options().filter((option) => !option.disabled && matches(option))),
    noMatches = () => searchable() && !!query() && !matching().size,
    clearTo = () => props.clearTo ?? "none",
    empty = () => props.empty ?? words.nothingToShow,
    clearable = () =>
      !!options().length
      && (values()
        ? !!props.setValues && (clearTo() === "all" ? !allChosen() : !!chosen().length)
        : !!props.setValue && !!value() && !!props.placeholder),
    clear = () => {
      if (values()) setValues(clearTo() === "all" ? options().map((option) => option.value) : []);
      else setValue("");
    };

  const chevron = () => (
    <AltArrowDownIcon
      aria-hidden="true"
      class="size-4 shrink-0 text-fl-subtle transition motion-reduce:transition-none group-aria-expanded:rotate-180"
    />
  );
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
      <Show when={!clearable()}>{chevron()}</Show>
    </>
  );

  const [active, setActive] = createSignal<Option>();
  let $filter: HTMLInputElement | undefined,
    $button: HTMLButtonElement | undefined,
    $popover: HTMLElement | undefined,
    typed = "",
    typedAt = 0;
  const optionId = (option: Option) => `${id}-option-${options().indexOf(option)}`,
    isChosen = (option: Option) =>
      values() ? values()!.includes(option.value) : option === selected(),
    // centred as it opens, e.g. a year among a century's; then only into view, as the keys move
    show = (option: Option | undefined, block: ScrollLogicalPosition = "nearest") => {
      setActive(option);
      if (option) document.getElementById(optionId(option))?.scrollIntoView({ block });
    },
    // by one, wrapping, skipping those that can't be chosen
    move = (by: number) => {
      const all = enabled(),
        at = all.indexOf(active()!);
      // onto the first or last, from none
      show(all.at(at < 0 ? (by > 0 ? 0 : -1) : (at + by) % all.length));
    },
    pick = (option: Option | undefined) => {
      if (!option || option.disabled) return;
      const all = values();
      if (all)
        return setValues(
          all.includes(option.value)
            ? all.filter((one) => one !== option.value)
            : [...all, option.value],
        );
      if (option.value !== value()) setValue(option.value);
      $popover?.hidePopover();
    },
    // to the next option starting with what's typed, as browsers' own do
    jump = (event: KeyboardEvent) => {
      typed = event.timeStamp - typedAt > 500 ? event.key : typed + event.key;
      typedAt = event.timeStamp;
      const all = enabled(),
        at = all.indexOf(active() ?? all.find(isChosen)!),
        // a key again moves on; more of a word stays put while it still matches
        from = typed.length === 1 ? at + 1 : Math.max(at, 0);
      show(
        [...all.slice(from), ...all.slice(0, from)].find((option) =>
          option.label.toLowerCase().startsWith(typed.toLowerCase()),
        ) ?? active(),
      );
    },
    // arrows move through what's listed, enter or space chooses; escape and tab are the popover's. a
    // filter keeps the keys that edit its text
    onListKeyDown = (event: KeyboardEvent) => {
      if (event.target !== $filter && typing(event)) jump(event);
      else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        move(event.key === "ArrowDown" ? 1 : -1);
      } else if (event.key === "Enter" || (event.key === " " && event.target !== $filter)) {
        event.preventDefault();
        pick(active());
      } else if ((event.key === "Home" || event.key === "End") && event.target !== $filter) {
        event.preventDefault();
        show(enabled().at(event.key === "Home" ? 0 : -1));
      }
    };
  const item = (option: () => Option) => (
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
      <span class="grow min-w-0 truncate">{option().label}</span>
      <Icon tone="accent" class={!isChosen(option()) && "invisible"}>
        <CheckIcon />
      </Icon>
    </div>
  );
  return (
    // its own id, as its trigger, dropdown and clear button are tied to it too
    <Field
      {...omit(props, "disabled")}
      id={id}
      error={error()}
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
          <button
            ref={(el) => ($button = el)}
            id={id}
            type="button"
            data-bone
            // a field's box, drawn bare in an editor's row
            data-field={props.trigger ? undefined : ""}
            disabled={props.disabled || !options().length}
            // so its value's read too, where a button's label hides it
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded="false"
            aria-controls={`${id}-list`}
            aria-keyshortcuts={props["aria-keyshortcuts"]}
            aria-required={props.required ? "true" : undefined}
            aria-invalid={error() ? "true" : undefined}
            aria-describedby={described(id, { hint: props.hint, error: error() })}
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
              "group flex items-center gap-2 max-w-full cursor-pointer",
              // as tall as a custom trigger, e.g. a Sidebar link's, with its corners
              props.trigger
                ? "w-full min-w-0 rounded-md not-disabled:hover:bg-fl-hover focus-visible:outline-2 outline-fl-accent"
                : [
                    inputClass(error()),
                    fieldInset,
                    "h-10 min-w-32 py-2.25 pr-2 text-sm/5",
                    values() && "w-full",
                  ],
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
                <Show when={props.icon}>
                  {(icon) => <span class={optionIcon}>{icon()()}</span>}
                </Show>
                <Show when={selected()?.icon}>
                  {(icon) => <span class={optionIcon}>{icon()()}</span>}
                </Show>
                <span class={["grow min-w-0 truncate text-left", !selected() && "text-fl-subtle"]}>
                  {selected()?.label ?? (options().length ? props.placeholder : empty())}
                </span>
                <Show when={!clearable()}>{chevron()}</Show>
              </>
            )}
          </button>
          {/* stops its form being submitted, as browsers don't check a button; just after it, so
              focusInvalid knows it's focused */}
          <Show when={props.required}>
            <input
              required
              aria-hidden="true"
              tabindex={-1}
              disabled={props.disabled}
              value={missing() ? "" : "chosen"}
              onInvalid={(event) => {
                event.preventDefault();
                setRefused(true);
                if ($button) focusInvalid($button);
              }}
              class="sr-only"
            />
          </Show>
          {/* what a form submits, as a select's name would */}
          <Show when={props.name}>
            <For each={values() ?? (selected() ? [selected()!.value] : [])}>
              {(value) => (
                <input type="hidden" name={props.name} value={value} disabled={props.disabled} />
              )}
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
                    ?? enabled()[0],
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
            // as wide as its longest option, up to the window's width
            class="max-h-80 open:flex flex-col w-max max-w-[calc(100vw-(--spacing(4)))]"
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
                  // or the best match is of what was typed before
                  flush();
                  show(enabled()[0]);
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
                          {(option) => item(option)}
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
                            {(option) => item(option)}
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
                  setValues(allChosen() ? [] : options().map((option) => option.value))
                }
                class="shrink-0 w-full text-left px-[calc(var(--fl-list-pad)+var(--fl-option-pad))] py-2 border-t border-fl-border text-sm [text-box:normal] text-fl-muted cursor-pointer outline-none hover:text-fl-fg focus-visible:text-fl-fg focus-visible:font-medium"
              >
                {allChosen() ? words.clearAll : words.selectAll}
              </button>
            </Show>
          </Panel>
          <Show when={clearable()}>
            <Clear label={words.clear(props.label)} onClick={clear} />
          </Show>
        </div>
      )}
    </Field>
  );
}
