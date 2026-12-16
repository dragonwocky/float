import type { JSX } from "@solidjs/web";
import {
  createMemo,
  createSignal,
  createUniqueId,
  For,
  Show,
  useContext,
  type ParentProps,
} from "solid-js";

import { useLocale } from "../locale";
import { navigate } from "../router";
import {
  activeRowClass,
  emptyClass,
  emptyTextClass,
  filterClass,
  groupHeadingClass,
  listPad,
  rowClass,
  surfaceClass,
} from "../styles";
import type { Class } from "../types";
import InCommand from "./InCommand";
import { KbdGroup } from "./Kbd";
import ScrollArea from "./ScrollArea";
import Icon from "./Icon";

type PaletteItem = {
  group: string;
  label: string;
  icon: () => JSX.Element;
  href?: string;
  run?: () => void;
  shortcut?: string[];
};

// a search field over what it finds, grouped, which runs one or goes to it; a card in place, or
// bare in a Command, which it closes once one's run
export default function Palette(
  props: ParentProps<{
  // those to show for what's typed
  search: (query: string) => PaletteItem[];
  // names its field
  label?: string;
  placeholder?: string;
  // compact: in the order found, each row ending in its group, rather than under headings
  variant?: "compact";
  class?: Class;
  }>,
) {
  const words = useLocale();
  const uid = createUniqueId(),
    command = useContext(InCommand),
    [query, setQuery] = createSignal(""),
    [active, setActive] = createSignal(0),
    compact = () => props.variant === "compact",
    // under their groups, in the order each first appears, or one unnamed section when compact;
    // numbered in that order, which the arrow keys follow
    sections = createMemo(() => {
      const groups = new Map<string, { item: PaletteItem; at: number }[]>(),
        found = props.search(query().trim());
      if (compact())
        groups.set(
          "",
          found.map((item) => ({ item, at: 0 })),
        );
      else
        for (const item of found)
          groups.set(item.group, [...(groups.get(item.group) ?? []), { item, at: 0 }]);
      let at = 0;
      return [...groups].map(([name, rows]) => ({
        name,
        rows: rows.map((row) => ({ ...row, at: at++ })),
      }));
    }),
    results = createMemo(() => sections().flatMap(({ rows }) => rows.map(({ item }) => item)));

  const optionId = (i: number) => `${uid}-option-${i}`,
    run = (item: PaletteItem | undefined) => {
      if (!item) return;
      command?.(item);
      if (!item.href) return item.run?.();
      const href = item.href;
      // after its Command closes, so the new page takes focus
      requestAnimationFrame(() => navigate(href));
    };

  const onKeyDown = (event: KeyboardEvent) => {
    const count = results().length;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!count) return;
      const next = (active() + (event.key === "ArrowDown" ? 1 : -1) + count) % count;
      setActive(next);
      document.getElementById(optionId(next))?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results()[active()]);
    }
  };

  return (
    <div class={[surfaceClass({}), "flex flex-col min-h-0 overflow-clip", props.class]}>
      <input
        role="combobox"
        aria-label={props.label ?? words.searchCommands}
        aria-expanded="true"
        aria-controls={`${uid}-list`}
        aria-activedescendant={results().length ? optionId(active()) : undefined}
        aria-autocomplete="list"
        placeholder={props.placeholder ?? words.typeACommand}
        spellcheck="false"
        // in a Command, it's drawn as it opens
        autofocus={!!command}
        value={query()}
        onInput={(event) => {
          setQuery(event.currentTarget.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        class={filterClass}
      />
      {/* shrinks to fit, e.g. a Command's in a short window */}
      <ScrollArea class="min-h-0 max-h-96">
        <div
          id={`${uid}-list`}
          role="listbox"
          aria-label={props.label ?? words.searchCommands}
          // relative, so what's positioned in a row, e.g. a hidden label, scrolls in it
          class={["relative", listPad]}
        >
          <For each={sections()} keyed={(section) => section.name}>
            {(section, i) => (
              <div
                role={compact() ? undefined : "group"}
                aria-labelledby={compact() ? undefined : `${uid}-group-${i()}`}
              >
                <Show when={!compact()}>
                  <div id={`${uid}-group-${i()}`} class={groupHeadingClass}>
                    {section().name}
                  </div>
                </Show>
                <For
                  each={section().rows}
                  // loading makes new objects: keep the rows, whose icons are slow to draw
                  keyed={(row) => row.item.label}
                >
                  {(row) => (
                    <div
                      id={optionId(row().at)}
                      role="option"
                      aria-selected={active() === row().at ? "true" : "false"}
                      onPointerMove={() => setActive(row().at)}
                      onClick={() => run(row().item)}
                      class={[rowClass, active() === row().at && activeRowClass]}
                    >
                      <Icon tone="muted">{row().item.icon()}</Icon>
                      <span class="grow truncate">{row().item.label}</span>
                      <Show when={row().item.shortcut}>
                        {(keys) => (
                          <KbdGroup keys={keys()} class="pl-6" />
                        )}
                      </Show>
                      <Show when={compact()}>
                        <span class="text-xs text-fl-muted">{row().item.group}</span>
                      </Show>
                    </div>
                  )}
                </For>
              </div>
            )}
          </For>
        </div>
      </ScrollArea>
      {/* its PaletteEmpty, or one saying there's nothing */}
      <Show when={!results().length}>{props.children ?? <PaletteEmpty />}</Show>
    </div>
  );
}

// shown when nothing matches what's typed, as a ListEmpty is, e.g. a link to ask for what's missing
function PaletteEmpty(props: ParentProps) {
  const words = useLocale();
  return (
    <div role="status" class={emptyClass}>
      {props.children ?? <p class={emptyTextClass}>{words.noResults}</p>}
    </div>
  );
}

export { PaletteEmpty, type PaletteItem };
