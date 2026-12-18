import { Badge, Surface, Text } from "@dragonwocky/float";
import { AltArrowRightIcon } from "@solar-icons/solid-v2/linear/alt-arrow-right";
import { dynamic } from "@solidjs/web";
import { createSignal, For, onCleanup, Show, type Component } from "solid-js";

import { hrefOf, isUtility } from "./commands";
import { docs, examples } from "./docs";

// a preview made for the grid, where its first example doesn't show it, e.g. an overlay that's
// only seen once it's opened, in docs/previews by the component's name
const previews: Record<string, Component | undefined> = import.meta.glob<Component>(
  "../previews/*.tsx",
  {
    eager: true,
    import: "default",
  },
);

// each component with something to show, not a type's or a utility's page
const shown = docs.flatMap((doc) => {
  const render =
    previews[`../previews/${doc.name}.tsx`] ?? examples(doc.name).find((one) => one.render)?.render;
  return !isUtility(doc.name) && !doc.imports?.startsWith("import type") && render
    ? [{ doc, render }]
    : [];
});

// an example shrunk to fit its box, never grown, and inert, as the card around it is a link
function Fitted(props: { render: Component }) {
  const Preview = dynamic(() => props.render),
    [scale, setScale] = createSignal(1);
  let $box: HTMLDivElement | undefined, $inner: HTMLDivElement | undefined;
  const fit = () => {
      if (!$box || !$inner) return;
      const style = getComputedStyle($box),
        width = $box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
        height = $box.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      setScale(Math.min(1, width / $inner.offsetWidth, height / $inner.offsetHeight));
    },
    observer = new ResizeObserver(fit);
  onCleanup(() => observer.disconnect());
  return (
    <div
      ref={(el) => (($box = el), observer.observe(el))}
      class="flex h-56 items-center justify-center overflow-hidden p-6"
    >
      {/* as wide as it'd be on a page, up to a column's width, so text wraps as it would there */}
      <div
        ref={(el) => (($inner = el), observer.observe(el))}
        inert
        class="w-max min-w-80 max-w-160 shrink-0 pointer-events-none"
        style={{ transform: `scale(${scale()})` }}
      >
        <Preview />
      </div>
    </div>
  );
}

// every component on a card of its own, shown as it looks, which opens its page
export default function Components() {
  return (
    // as many columns as fit, each at least 18rem, e.g. two on a laptop's page
    <div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-6">
      <For each={shown}>
        {(item) => (
          <a
            href={hrefOf(item.doc.name)}
            class="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fl-accent"
          >
            <Surface
              title={item.doc.name}
              actions={
                <>
                  <Show when={item.doc.unstable}>
                    <Badge tone="warning">Unstable</Badge>
                  </Show>
                  <AltArrowRightIcon
                    aria-hidden="true"
                    class="text-fl-muted transition-transform group-hover:translate-x-0.5 group-hover:text-fl-fg motion-reduce:transition-none"
                  />
                </>
              }
              class="h-full flex flex-col transition-colors group-hover:border-fl-subtle"
            >
              <Fitted render={item.render} />
              <div class="border-t border-fl-border px-6 py-4">
                <Text size="small" tone="muted">
                  {item.doc.description}
                </Text>
              </div>
            </Surface>
          </a>
        )}
      </For>
    </div>
  );
}
