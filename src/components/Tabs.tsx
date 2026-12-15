import type { JSX } from "@solidjs/web";
import {
  createEffect,
  createSignal,
  createUniqueId,
  For,
  Loading,
  onSettled,
  Show,
  untrack,
} from "solid-js";

import { route } from "../router";
import { indicatorClass, slide } from "../styles";
import type { Class } from "../types";

type Tab = {
  id: string;
  label: string;
  content: () => JSX.Element;
  // shown while it's first drawn and loads
  skeleton?: () => JSX.Element;
};

export default function Tabs(props: { label: string; tabs: Tab[]; class?: Class }) {
  let $list: HTMLDivElement | undefined;
  const uid = createUniqueId(),
    // the one a link's #id names, e.g. /settings#billing
    linked = (hash = route().hash) => {
      const id = decodeURIComponent(hash.slice(1));
      return props.tabs.some((tab) => tab.id === id) ? id : undefined;
    },
    [selected, setSelected] = createSignal(untrack(linked)),
    // panels are kept once opened, so switching back is instant and keeps what was typed
    [opened, setOpened] = createSignal(new Set([untrack(() => linked() ?? props.tabs[0].id)])),
    open = (id: string) => {
      setSelected(id);
      // once the skeleton has been painted, as drawing a panel holds that up
      requestAnimationFrame(() => setTimeout(() => setOpened((prev) => new Set([...prev, id]))));
    },
    // chosen, so a reload keeps it; replaced, not pushed, so back leaves the page rather than
    // stepping through its tabs, and without telling the router, which would load the page again
    choose = (id: string) => {
      open(id);
      history.replaceState(history.state, "", `#${encodeURIComponent(id)}`);
    },
    current = () => props.tabs.find((tab) => tab.id === selected()) ?? props.tabs[0],
    index = () => props.tabs.indexOf(current()),
    // its #id, so a reload, or a link to it, scrolls to it as to any other
    tabId = (tab: Tab) => tab.id,
    // each tab's own, so a new selection changes which the background follows, rather than moving a
    // name from one tab to the next, which only slid leftwards
    anchor = (i: number) => `--tab-${uid}-${i}`,
    panelId = (tab: Tab) => `${uid}-panel-${tab.id}`;

  createEffect(index, (i, prev) => slide($list, prev, i));
  // and a link to another while it's open: from another page, or as the router doesn't see the
  // hash a tab writes, by a #link on this one
  const follow = (id?: string) => {
    if (id && id !== untrack(selected)) open(id);
  };
  createEffect(() => linked(), follow);
  onSettled(() => {
    const onHash = () => follow(linked(location.hash));
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  });

  // arrow keys move between tabs, as in the aria tabs pattern, and each is reached with Tab too
  const onKeyDown = (event: KeyboardEvent, i: number) => {
    const last = props.tabs.length - 1,
      next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const tab = props.tabs[next > last ? 0 : next < 0 ? last : next];
    choose(tab.id);
    document.getElementById(tabId(tab))?.focus();
  };

  return (
    <div class={props.class}>
      {/* one row, which scrolls when it doesn't fit; padded so outlines aren't clipped */}
      <div
        ref={(el) => ($list = el)}
        role="tablist"
        aria-label={props.label}
        style={{ "--fl-indicator": anchor(index()) }}
        class={[
          "relative flex gap-1 mb-6 -m-0.5 p-0.5 overflow-x-auto scrollbar-none",
          indicatorClass,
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
              onClick={() => choose(tab.id)}
              onKeyDown={(event) => onKeyDown(event, i())}
              style={{ "anchor-name": anchor(i()) }}
              class={[
                // padded as a Button
                "relative shrink-0 inline-flex items-center px-4 py-3 rounded-md text-sm/4 font-medium cursor-pointer",
                // inside it, as the row scrolls, so clips what's outside its padding
                "focus-visible:-outline-offset-1",
                // forced colours drop backgrounds, so the selected tab is underlined too
                "forced-colors:aria-selected:after:absolute forced-colors:aria-selected:after:inset-x-2",
                "forced-colors:aria-selected:after:bottom-0 forced-colors:aria-selected:after:border-b-2",
                current() === tab
                  ? "text-fl-fg not-supports-[position-anchor:--a]:bg-fl-selected"
                  : "text-fl-muted hover:text-fl-fg hover:bg-fl-hover",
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
