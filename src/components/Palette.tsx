import type { JSX } from "@solidjs/web";
import { createMemo, createSignal, createUniqueId, For, Show, useContext } from "solid-js";

import { useLocale } from "../locale";
import { navigate } from "../router";
import { surfaceClass } from "../styles";
import type { Class } from "../types";
import InCommand from "./InCommand";
import Kbd from "./Kbd";
import ScrollArea from "./ScrollArea";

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
export default function Palette(props: {
  // those to show for what's typed
  search: (query: string) => PaletteItem[];
  // called as one's chosen, before it runs, e.g. to close what it's in
  onRun?: (item: PaletteItem) => void;
  // names its field
  label?: string;
  placeholder?: string;
  // shown when nothing matches what's typed, e.g. a link to ask for what's missing
  empty?: JSX.Element;
  // focuses its field when it's drawn; in a Command, it does
  autofocus?: boolean;
  // compact: in the order found, each row ending in its group, rather than under headings
  variant?: "compact";
  class?: Class;
}) {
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
      props.onRun?.(item);
      command?.(item);
      if (!item.href) return item.run?.();
      const href = item.href;
      // after what onRun does, e.g. closing, so the new page takes focus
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
        autofocus={props.autofocus ?? !!command}
        value={query()}
        onInput={(event) => {
          setQuery(event.currentTarget.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        class="shrink-0 w-full px-4 pt-3 pb-2.75 bg-transparent border-b border-fl-border outline-none text-sm placeholder:text-fl-subtle"
      />
      {/* shrinks to fit, e.g. a Command's in a short window */}
      <ScrollArea class="min-h-0 max-h-96">
        <div
          id={`${uid}-list`}
          role="listbox"
          aria-label={props.label ?? words.searchCommands}
          // relative, so what's positioned in a row, e.g. a hidden label, scrolls in it
          class="relative p-1.5 [--fl-pad:--spacing(1.5)]"
        >
          <For each={sections()} keyed={(section) => section.name}>
            {(section, i) => (
              <div
                role={compact() ? undefined : "group"}
                aria-labelledby={compact() ? undefined : `${uid}-group-${i()}`}
              >
                <Show when={!compact()}>
                  <div
                    id={`${uid}-group-${i()}`}
                    class="px-3 pt-3 pb-1.5 text-xs font-medium text-fl-muted"
                  >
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
                      class={[
                        "flex items-center gap-3 min-h-9 px-3 rounded-(--fl-inner) text-sm cursor-pointer",
                        active() === row().at
                          && "bg-fl-selected forced-colors:outline-solid forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]",
                      ]}
                    >
                      <span class="shrink-0 text-fl-muted [&>svg]:size-4">{row().item.icon()}</span>
                      <span class="grow truncate">{row().item.label}</span>
                      <Show when={row().item.shortcut}>
                        {(keys) => (
                          <span class="flex gap-1 pl-6">
                            <For each={keys()}>{(key) => <Kbd>{key}</Kbd>}</For>
                          </span>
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
      <Show when={!results().length}>
        <div role="status" class="px-3 pb-6 pt-4.5 text-center text-sm text-fl-muted">
          {props.empty ?? words.noResults}
        </div>
      </Show>
    </div>
  );
}

export type { PaletteItem };
