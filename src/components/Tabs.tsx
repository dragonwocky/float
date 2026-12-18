import type { JSX } from "@solidjs/web";
import { createEffect, createSignal, createUniqueId, For, Loading, Show, untrack } from "solid-js";

import { indicatorClass, slide } from "../styles";
import type { Class } from "../types";
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

type Tab = {
  id: string;
  label: string;
  // before its label, e.g. a Solar icon
  icon?: JSX.Element;
  // shown, but can't be chosen, e.g. a view that's not set up yet
  disabled?: boolean;
  content: () => JSX.Element;
  // shown while it's first drawn and loads
  skeleton?: () => JSX.Element;
};

export default function Tabs(props: {
  /** What the tabs are views of. */
  label: string;
  /**
   * Each tab: an id unique among them, its label, an icon before it, whether it can't be chosen,
   * its panel's content, and what shows while that loads.
   */
  tabs: Tab[];
  /**
   * The chosen tab's id; the app's, given this or `setTab`. Unset, or one that can't be chosen,
   * opens the first that can.
   */
  tab?: string;
  /**
   * Called with a tab's id as it's chosen, e.g. `(id) => setParam("tab", id)` to keep it in the
   * address.
   */
  setTab?: (id: string) => void;
  /**
   * A row above the panel, or a column beside it, e.g. for a settings page's many tabs, moved
   * through with the up and down arrow keys.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /** For size and position. */
  class?: Class;
}) {
  let $list: HTMLDivElement | undefined;
  const uid = createUniqueId(),
    vertical = () => props.orientation === "vertical",
    // the first that can be chosen, open at first
    first = () => props.tabs.find((tab) => !tab.disabled) ?? props.tabs[0],
    [own, setOwn] = createSignal<string>(),
    selected = () => (props.tab !== undefined || props.setTab ? props.tab : own()),
    choose = (id: string) => {
      setOwn(id);
      props.setTab?.(id);
    },
    current = () => props.tabs.find((tab) => tab.id === selected() && !tab.disabled) ?? first(),
    // by id, as tabs written with JSX in them are new objects each time they're read
    index = () => props.tabs.findIndex((tab) => tab.id === current().id),
    chosen = (tab: Tab) => tab.id === current().id,
    tabId = (tab: Tab) => `${uid}-tab-${tab.id}`,
    // each tab's own name, as moving one name between tabs only slid leftwards
    anchor = (i: number) => `--tab-${uid}-${i}`,
    panelId = (tab: Tab) => `${uid}-panel-${tab.id}`;

  // panels are kept once opened, so switching back is instant and keeps what was typed
  const [opened, setOpened] = createSignal(new Set([untrack(() => current().id)]));
  createEffect(
    () => current().id,
    (id) => {
      // once the skeleton has been painted, as drawing a panel holds that up
      requestAnimationFrame(() => setTimeout(() => setOpened((prev) => new Set([...prev, id]))));
    },
  );
  createEffect(index, (i, prev) => slide($list, prev, i));

  // one Tab stop, so a long row is quick to pass
  const onKeyDown = (event: KeyboardEvent, id: string) => {
    const enabled = props.tabs.filter((tab) => !tab.disabled),
      at = enabled.findIndex((tab) => tab.id === id),
      last = enabled.length - 1,
      [back, forth] = vertical() ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"],
      next = { [forth]: at + 1, [back]: at - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const tab = enabled[next > last ? 0 : next < 0 ? last : next]!;
    choose(tab.id);
    document.getElementById(tabId(tab))?.focus();
  };

  return (
    <div class={[vertical() && "flex gap-8", props.class]}>
      {/* one row, which scrolls when it doesn't fit, or a column; padded so outlines aren't clipped */}
      <ScrollArea
        orientation={vertical() ? "vertical" : "horizontal"}
        class={["-m-0.5", vertical() ? "shrink-0 self-start" : "mb-6"]}
      >
        <div
          ref={(el) => ($list = el)}
          role="tablist"
          aria-label={props.label}
          aria-orientation={vertical() ? "vertical" : undefined}
          style={{ "--fl-indicator": anchor(index()) }}
          class={["relative flex gap-1 p-0.5", vertical() && "flex-col", indicatorClass]}
        >
          <For each={props.tabs}>
            {(tab, i) => (
              <button
                id={tabId(tab)}
                role="tab"
                data-bone
                type="button"
                aria-selected={chosen(tab) ? "true" : "false"}
                tabindex={chosen(tab) ? 0 : -1}
                disabled={tab.disabled}
                onClick={() => choose(tab.id)}
                onKeyDown={(event) => onKeyDown(event, tab.id)}
                style={{ "anchor-name": anchor(i()) }}
                class={[
                  // padded as a Button
                  "relative shrink-0 inline-flex items-center gap-2 px-4 py-3 rounded-md text-sm/4 font-medium cursor-pointer",
                  "disabled:opacity-50 disabled:cursor-default",
                  // inside it, as the row scrolls, so clips what's outside its padding
                  "focus-visible:-outline-offset-1",
                  // forced colours drop backgrounds, so the selected tab is underlined too
                  "forced-colors:aria-selected:after:absolute forced-colors:aria-selected:after:inset-x-2",
                  "forced-colors:aria-selected:after:bottom-0 forced-colors:aria-selected:after:border-b-2",
                  // a column's are as wide as its widest, their labels at the start
                  vertical() && "justify-start",
                  chosen(tab)
                    ? "text-fl-fg not-supports-[position-anchor:--a]:bg-fl-selected"
                    : "text-fl-muted not-disabled:hover:text-fl-fg not-disabled:hover:bg-fl-hover",
                ]}
              >
                <Show when={tab.icon}>
                  <Icon>{tab.icon}</Icon>
                </Show>
                {tab.label}
              </button>
            )}
          </For>
        </div>
      </ScrollArea>
      <div class={vertical() && "min-w-0 flex-1"}>
        <For each={props.tabs}>
          {(tab) => (
            <Show when={chosen(tab) || opened().has(tab.id)}>
              <div
                role="tabpanel"
                id={panelId(tab)}
                aria-labelledby={tabId(tab)}
                // found by the browser's find in page, which opens its tab
                hidden={!chosen(tab) ? "until-found" : undefined}
                onBeforeMatch={() => choose(tab.id)}
              >
                <Show when={opened().has(tab.id)} fallback={tab.skeleton?.()}>
                  <Loading fallback={tab.skeleton?.()}>{tab.content()}</Loading>
                </Show>
              </div>
            </Show>
          )}
        </For>
      </div>
    </div>
  );
}
