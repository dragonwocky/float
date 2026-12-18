import type { JSX } from "@solidjs/web";
import { onSettled, type ParentProps } from "solid-js";

// for its history entries, which restoring the scroll goes by
import "../router";
import type { Class } from "../types";
import ScrollArea from "./ScrollArea";

// where each history entry was scrolled to, until the page is reloaded
const scrolls = new Map<number, number>();

// keeps an element's scroll for each history entry, going back to it once what's in it loads
const restoreScroll = (el: HTMLElement) => {
  let current: number = history.state?.entry,
    path = location.pathname,
    target: number | undefined,
    // a #hash on another page, whose element isn't there until the page is
    anchor: string | undefined;
  const settle = () => {
      if (target !== undefined) el.scrollTop = target;
      if (anchor) document.getElementById(anchor)?.scrollIntoView();
    },
    // and as what's in it resizes without changing, e.g. as fonts load
    resizing = new ResizeObserver(settle),
    loading = new MutationObserver(() => {
      for (const child of el.children) resizing.observe(child);
      settle();
    }),
    // settles now, and again as what's in it loads
    follow = () => {
      loading.observe(el, { childList: true, subtree: true });
      for (const child of el.children) resizing.observe(child);
      settle();
    },
    hashed = () => decodeURIComponent(location.hash.slice(1)),
    // once it's scrolled or used, it's left alone
    stop = () => {
      target = anchor = undefined;
      loading.disconnect();
      resizing.disconnect();
    },
    onScroll = () => {
      if (target === undefined) scrolls.set(current, el.scrollTop);
    },
    onPopState = () => {
      const { entry } = history.state ?? {};
      if (entry === undefined || entry === current) return;
      const moved = path !== location.pathname;
      current = entry;
      path = location.pathname;
      target = scrolls.get(entry);
      if (target === undefined && moved) {
        if (location.hash) anchor = hashed();
        else target = 0;
      }
      // a #hash on this page, scrolled to by the browser
      if (target === undefined && !anchor) return stop();
      follow();
    },
    used = ["wheel", "touchstart", "pointerdown", "keydown"];
  // loaded with a #hash, before the page that has it was there
  if (location.hash) {
    anchor = hashed();
    follow();
  }
  el.addEventListener("scroll", onScroll);
  addEventListener("popstate", onPopState);
  for (const event of used) addEventListener(event, stop, { capture: true, passive: true });
  return () => {
    stop();
    el.removeEventListener("scroll", onScroll);
    removeEventListener("popstate", onPopState);
    for (const event of used) removeEventListener(event, stop, { capture: true });
  };
};

// the page's main content, which scrolls on its own
export default function Page(
  props: ParentProps<{
    /** Routes, each starting with a Title. */
    children?: JSX.Element;
    /**
     * Unpadded, so what's in it fills it to its edges, e.g. a map. Reactive, so one route can set
     * it: `fill={route().pathname === "/map"}`.
     */
    fill?: boolean;
    /** For position only. */
    class?: Class;
  }>,
) {
  let $page: HTMLElement | undefined;
  // back to where it was scrolled to, or its #hash, as a browser's own page does
  onSettled(() => ($page ? restoreScroll($page) : undefined));
  return (
    // beside the Sidebar, or under its bar on narrow windows
    <div class="grow min-w-0 min-h-0 m-2 max-md:mt-0 rounded-lg bg-fl-canvas">
      <ScrollArea
        ref={(el) => ($page = el)}
        role="main"
        // its own stacking, so nothing in it rises over the sidebar opened over it
        class={["h-full rounded-lg border bg-fl-surface border-fl-border isolate", props.class]}
        viewport={[
          // sized by the window, not what's in it, so a Section can be as tall as it with cqh
          "@container-size",
          // snapped to a Section scrolled near, just inside the padding, where the first one sits
          "snap-y snap-proximity",
          !props.fill && "scroll-pt-6 sm:scroll-pt-8",
        ]}
        content={[
          "relative",
          props.fill
            ? "h-full"
            : [
                "px-4 py-6 sm:px-10 sm:py-8",
                // for a Section to reach past it, to the window's edge
                "[--fl-page-pad:--spacing(6)] sm:[--fl-page-pad:--spacing(8)]",
              ],
        ]}
      >
        {props.children}
      </ScrollArea>
    </div>
  );
}
