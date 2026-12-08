import { createSignal } from "solid-js";

const [route, setRoute] = createSignal(new URL(location.href), {
  // a new URL for the same place isn't a change, which would load the page's data again
  equals: (a, b) => a.href === b.href,
});

// identifies a history entry, e.g. for Page to find where it was scrolled to
const entry = () => ({ entry: Math.random() });

const redirect = (href: string) => {
    const dest = new URL(href, location.href);
    if (dest.origin === location.origin) {
      history.replaceState(entry(), "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.replace(dest);
  },
  navigate = (href: string) => {
    const dest = new URL(href, location.href);
    if (dest.href === route().href) return;
    if (dest.origin === location.origin) {
      history.pushState(entry(), "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.assign(dest);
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

export { route, navigate, navigated, redirect };
