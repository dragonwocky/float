import type { JSX } from "@solidjs/web";
import { createSignal, createUniqueId, For, Loading, Show, untrack } from "solid-js";

import type { Class } from "../types";

type Tab = {
  id: string;
  label: string;
  content: () => JSX.Element;
  // shown while it's first drawn and loads
  skeleton?: () => JSX.Element;
};

export default function Tabs(props: { label: string; tabs: Tab[]; class?: Class }) {
  const uid = createUniqueId(),
    [selected, setSelected] = createSignal<string>(),
    // panels are kept once opened, so switching back is instant and keeps what was typed
    [opened, setOpened] = createSignal(new Set([untrack(() => props.tabs[0].id)])),
    open = (id: string) => {
      setSelected(id);
      // once the skeleton has been painted, as drawing a panel holds that up
      requestAnimationFrame(() => setTimeout(() => setOpened((prev) => new Set([...prev, id]))));
    },
    current = () => props.tabs.find((tab) => tab.id === selected()) ?? props.tabs[0],
    tabId = (tab: Tab) => `${uid}-tab-${tab.id}`,
    // each tab's own, so a new selection changes which the background follows, rather than moving a
    // name from one tab to the next, which only slid leftwards
    anchor = (i: number) => `--tab-${uid}-${i}`,
    panelId = (tab: Tab) => `${uid}-panel-${tab.id}`;

  // arrow keys move between tabs, as in the aria tabs pattern, and each is reached with Tab too
  const onKeyDown = (event: KeyboardEvent, i: number) => {
    const last = props.tabs.length - 1,
      next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const tab = props.tabs[next > last ? 0 : next < 0 ? last : next];
    open(tab.id);
    document.getElementById(tabId(tab))?.focus();
  };

  return (
    <div class={props.class}>
      {/* one row, which scrolls when it doesn't fit; padded so outlines aren't clipped */}
      <div
        role="tablist"
        aria-label={props.label}
        style={{ "--tab": anchor(props.tabs.indexOf(current())) }}
        class={[
          "relative flex gap-1 mb-5.5 -m-0.5 p-0.5 overflow-x-auto scrollbar-none",
          // the selected tab's background, which slides to the next one selected
          "before:absolute before:[position-anchor:var(--tab)] before:rounded-md before:bg-sp-selected",
          // the tab's place and size, so the background moves and resizes as one
          "before:[top:anchor(top)] before:[left:anchor(left)]",
          "before:[width:anchor-size(width)] before:[height:anchor-size(height)]",
          "motion-safe:before:transition-[left,width] motion-safe:before:duration-200 motion-safe:before:ease-[ease]",
          "not-supports-[position-anchor:--a]:before:hidden",
        ]}
      >
        <For each={props.tabs}>
          {(tab, i) => (
            <button
              id={tabId(tab)}
              role="tab"
              data-bone
              type="button"
              aria-selected={current() === tab ? "true" : "false"}
              onClick={() => open(tab.id)}
              onKeyDown={(event) => onKeyDown(event, i())}
              style={{ "anchor-name": anchor(i()) }}
              class={[
                "relative shrink-0 px-3 py-2.25 rounded-md text-sm font-medium cursor-pointer",
                // inside it, as the row scrolls, so clips what's outside its padding
                "focus-visible:-outline-offset-1",
                // forced colours drop backgrounds, so the selected tab is underlined too
                "forced-colors:aria-selected:after:absolute forced-colors:aria-selected:after:inset-x-2",
                "forced-colors:aria-selected:after:bottom-0 forced-colors:aria-selected:after:border-b-2",
                current() === tab
                  ? "text-sp-fg not-supports-[position-anchor:--a]:bg-sp-selected"
                  : "text-sp-muted hover:text-sp-fg hover:bg-sp-hover",
              ]}
            >
              {tab.label}
            </button>
          )}
        </For>
      </div>
      <For each={props.tabs}>
        {(tab) => (
          <Show when={current() === tab || opened().has(tab.id)}>
            <div
              role="tabpanel"
              id={panelId(tab)}
              aria-labelledby={tabId(tab)}
              // found by the browser's find in page, which opens its tab
              hidden={current() !== tab ? "until-found" : undefined}
              onBeforeMatch={() => open(tab.id)}
            >
              <Show when={opened().has(tab.id)} fallback={tab.skeleton?.()}>
                <Loading fallback={tab.skeleton?.()}>{tab.content()}</Loading>
              </Show>
            </div>
          </Show>
        )}
      </For>
    </div>
  );
}
