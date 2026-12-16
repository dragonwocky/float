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
import Icon from "./Icon";
import ScrollArea from "./ScrollArea";

type Tab = {
  id: string;
  label: string;
  // before its label, e.g. a lucide icon
  icon?: JSX.Element;
  // shown, but can't be chosen, e.g. a view that's not set up yet
  disabled?: boolean;
  content: () => JSX.Element;
  // shown while it's first drawn and loads
  skeleton?: () => JSX.Element;
};

export default function Tabs(props: {
  label: string;
  tabs: Tab[];
  // a row above the panel, or a column beside it, e.g. for many tabs in settings
  orientation?: "horizontal" | "vertical";
  class?: Class;
}) {
  let $list: HTMLDivElement | undefined;
  const uid = createUniqueId(),
    vertical = () => props.orientation === "vertical",
    // the first that can be chosen, open at first
    first = () => props.tabs.find((tab) => !tab.disabled) ?? props.tabs[0],
    // the one a link's #id names, e.g. /settings#billing
    linked = (hash = route().hash) => {
      const id = decodeURIComponent(hash.slice(1));
      return props.tabs.some((tab) => tab.id === id && !tab.disabled) ? id : undefined;
    },
    [selected, setSelected] = createSignal(untrack(linked)),
    // panels are kept once opened, so switching back is instant and keeps what was typed
    [opened, setOpened] = createSignal(new Set([untrack(() => linked() ?? first().id)])),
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
    current = () => props.tabs.find((tab) => tab.id === selected()) ?? first(),
    // by id, as tabs written with JSX in them are new objects each time they're read
    index = () => props.tabs.findIndex((tab) => tab.id === current().id),
    chosen = (tab: Tab) => tab.id === current().id,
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

  // only the chosen tab is a stop for Tab, so a long row is quick to pass; arrow keys along the
  // row or column move between tabs, as in the aria tabs pattern, past disabled ones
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
    </div>
  );
}
