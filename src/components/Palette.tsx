import type { JSX } from "@solidjs/web";
import {
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  For,
  onSettled,
  Show,
} from "solid-js";

import { navigate } from "../router";
import { isShortcut } from "../shortcuts";
import type { Class } from "../types";
import Kbd from "./Kbd";
import Modal from "./Modal";

type Command = {
  group: string;
  label: string;
  icon: () => JSX.Element;
  href?: string;
  run?: () => void;
  shortcut?: string[];
};

// opens or closes it from elsewhere, e.g. a Search item in the Sidebar, as mod K does
const [open, setPalette] = createSignal(false);

export default function Palette(props: {
  // those to show for what's typed
  search: (query: string) => Command[];
  // e.g. to load what's searched, so new records show up
  onOpen?: () => void;
  // on its panel
  class?: Class;
}) {
  const uid = createUniqueId(),
    [query, setQuery] = createSignal(""),
    [active, setActive] = createSignal(0),
    results = createMemo(() => props.search(query().trim()));
  let $input: HTMLInputElement | undefined;
  createEffect(open, (open) => {
    if (!open) return;
    props.onOpen?.();
    requestAnimationFrame(() => $input?.focus());
  });

  const optionId = (i: number) => `${uid}-option-${i}`,
    close = () => {
      setPalette(false);
      setQuery("");
      setActive(0);
    },
    run = (command: Command | undefined) => {
      if (!command) return;
      close();
      if (!command.href) return command.run?.();
      const href = command.href;
      // closing gives focus back to what opened it, whose tooltip would show
      // until the new page takes focus, so it's let go of once it's closed
      requestAnimationFrame(() => {
        (document.activeElement as HTMLElement | null)?.blur();
        navigate(href);
      });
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

  onSettled(() => {
    const onGlobalKeydown = (event: KeyboardEvent) => {
      if (!isShortcut(event, "k", { mod: true })) return;
      event.preventDefault();
      if (open()) close();
      else setPalette(true);
    };
    addEventListener("keydown", onGlobalKeydown);
    return () => removeEventListener("keydown", onGlobalKeydown);
  });

  return (
    <Modal palette open={open()} label="Command menu" onClose={close} class={props.class}>
      <input
        ref={(el) => ($input = el)}
        role="combobox"
        aria-label="Search commands"
        aria-expanded="true"
        aria-controls={`${uid}-list`}
        aria-activedescendant={results().length ? optionId(active()) : undefined}
        aria-autocomplete="list"
        placeholder="Type a command or search..."
        spellcheck="false"
        value={query()}
        onInput={(event) => {
          setQuery(event.currentTarget.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        class="w-full px-4 pt-3 pb-2.75 bg-transparent border-b border-fl-border outline-none text-sm placeholder:text-fl-subtle"
      />
      <ul
        id={`${uid}-list`}
        role="listbox"
        aria-label="Command palette"
        class="max-h-96 overflow-auto p-1.5 [--fl-pad:--spacing(1.5)]"
      >
        <For
          each={results()}
          // loading makes new objects: keep the rows, whose icons are slow to draw
          keyed={(command) => `${command.group}\0${command.label}`}
        >
          {(command, i) => (
            <li
              id={optionId(i())}
              role="option"
              aria-selected={active() === i() ? "true" : "false"}
              onPointerMove={() => setActive(i())}
              onClick={() => run(command())}
              class={[
                "flex items-center gap-3 min-h-9 px-3 rounded-(--fl-inner) text-sm cursor-pointer",
                active() === i() && "bg-fl-selected",
              ]}
            >
              <span class="shrink-0 text-fl-muted [&>svg]:size-4">{command().icon()}</span>
              <span class="grow truncate">{command().label}</span>
              <Show when={command().shortcut}>
                {(keys) => (
                  <span class="flex gap-1">
                    <For each={keys()}>{(key) => <Kbd>{key}</Kbd>}</For>
                  </span>
                )}
              </Show>
              <span class="text-xs text-fl-muted">{command().group}</span>
            </li>
          )}
        </For>
      </ul>
      <Show when={!results().length}>
        <p role="status" class="px-3 pb-6 pt-4.5 text-center text-sm text-fl-muted">
          No results
        </p>
      </Show>
    </Modal>
  );
}

export { setPalette, type Command };
