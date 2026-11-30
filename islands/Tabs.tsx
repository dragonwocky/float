import type { JSX } from "@solidjs/web";
import { createSignal, createUniqueId, For, Loading, Show, untrack } from "solid-js";

type Tab = {
  id: string;
  label: string;
  content: () => JSX.Element;
  // shown while it's first drawn and loads
  skeleton?: () => JSX.Element;
};

export default function Tabs(props: {
  label: string;
  tabs: Tab[];
  class?: JSX.ElementAttributes<HTMLElement>["class"];
}) {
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
    panelId = (tab: Tab) => `${uid}-panel-${tab.id}`;

  // roving focus, per the aria tabs pattern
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
      <div role="tablist" aria-label={props.label} class="flex flex-wrap gap-1 mb-6">
        <For each={props.tabs}>
          {(tab, i) => (
            <button
              id={tabId(tab)}
              role="tab"
              type="button"
              aria-selected={current() === tab ? "true" : "false"}
              aria-controls={panelId(tab)}
              tabindex={current() === tab ? 0 : -1}
              onClick={() => open(tab.id)}
              onKeyDown={(event) => onKeyDown(event, i())}
              class={[
                "px-3 py-2.25 rounded-md text-sm font-medium transition cursor-pointer",
                current() === tab
                  ? "bg-sp-selected text-sp-fg"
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
              hidden={current() !== tab}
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

// while the page loads
function TabsSkeleton(props: { labels: string[] }) {
  return (
    <div aria-hidden="true" class="flex flex-wrap gap-1 mb-6">
      <For each={props.labels}>
        {(label) => (
          <span class="px-3 py-2.25 rounded-md bg-sp-selected text-sm font-medium text-transparent select-none motion-safe:animate-pulse">
            {label}
          </span>
        )}
      </For>
    </div>
  );
}

export { TabsSkeleton };
