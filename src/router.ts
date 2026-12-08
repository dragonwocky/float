import { createSignal } from "solid-js";

const [route, setRoute] = createSignal(new URL(location.href), {
    // a new URL for the same place isn't a change, which would load the page's data again
    equals: (a, b) => a.href === b.href,
  }),
  duration = (ms: number) => (matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms);

// identifies a history entry, to find where it was scrolled to
const entry = () => ({ entry: Math.random() }),
  // when going back to it, until the page is reloaded
  scrolls = new Map<number, number>();

const redirect = (href: string) => {
    const dest = new URL(href, location.href);
    if (dest.origin === location.origin) {
      history.replaceState(entry(), "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.replace(dest);
  },
  navigate = (href: string) => {
    const dest = new URL(href, location.href);
    if (dest.href === route().href) return location.reload();
    if (dest.origin === location.origin) {
      history.pushState(entry(), "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.assign(dest);
  };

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
    loading = new MutationObserver(settle),
    // settles now, and again as what's in it loads
    follow = () => {
      loading.observe(el, { childList: true, subtree: true });
      settle();
    },
    hashed = () => decodeURIComponent(location.hash.slice(1)),
    // once it's scrolled or used, it's left alone
    stop = () => {
      target = anchor = undefined;
      loading.disconnect();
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

addEventListener("DOMContentLoaded", () => {
  dispatchEvent(new Event("popstate"));
});

// the first is the page loading, rather than a navigation
let changes = 0;
const navigated = () => changes > 1;

addEventListener("popstate", () => {
  changes++;
  // the first, or one for a #hash, which the browser adds and scrolls to
  if (!history.state?.entry) history.replaceState(entry(), "");
  setRoute(new URL(location.href));
});

document.addEventListener("click", (event) => {
  // those for the browser, e.g. to open a new tab
  if (event.defaultPrevented || event.button) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(event.target instanceof Element)) return;
  const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!anchor || anchor.hasAttribute("download")) return;
  if (anchor.target && anchor.target !== "_self") return;
  if (anchor.hash && anchor.href.split("#")[0] === location.href.split("#")[0]) return;
  event.preventDefault();
  // after the next frame's painted, so what the click starts, e.g. the Sidebar's bar sliding,
  // is under way before the page it opens is drawn, which holds up the main thread
  requestAnimationFrame(() => setTimeout(() => navigate(anchor.href)));
});

export { route, navigate, navigated, duration, redirect, restoreScroll };
