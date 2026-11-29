import { createSignal } from "solid-js";

const [route, setRoute] = createSignal(new URL(location.href), {
    // a new URL for the same place isn't a change, which would load the page's data again
    equals: (a, b) => a.href === b.href,
  }),
  duration = (ms: number) => (matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms);

const redirect = (href: string) => {
    const dest = new URL(href, location.href);
    if (dest.origin === location.origin) {
      globalThis?.history.replaceState(null, "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.replace(dest);
  },
  navigate = (href: string) => {
    const dest = new URL(href, location.href);
    if (dest.href === route().href) return location.reload();
    if (dest.origin === location.origin) {
      globalThis?.history.pushState(null, "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.assign(dest);
  };

addEventListener("DOMContentLoaded", () => {
  dispatchEvent(new Event("popstate"));
});

addEventListener("popstate", () => {
  setRoute(new URL(location.href));
});

document.addEventListener("click", (event) => {
  if (event.target instanceof Element) {
    const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor) return;
    event.preventDefault();
    navigate(anchor.href);
  }
});

export { route, navigate, duration, redirect };
