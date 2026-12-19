import { createSignal } from "solid-js";

// where the app is served from, e.g. "/float", from vite's base; "" at the root
// @ts-ignore -- written out in full, as vite replaces it
const served: string = import.meta.env.BASE_URL,
  base = served.startsWith("/") ? served.replace(/\/$/, "") : "";

// a path in the app, e.g. "/theming", as the browser needs it; other urls are left as they are
const relative = (href: string) =>
    href.startsWith("/") && !href.startsWith("//") ? base + href : href,
  within = (url: URL) => url.pathname === base || url.pathname.startsWith(`${base}/`),
  // a url as the app knows it: without the base
  inApp = (href: URL | string) => {
    const url = new URL(href);
    if (within(url)) url.pathname = url.pathname.slice(base.length) || "/";
    return url;
  },
  here = () => inApp(location.href);

const [route, setRoute] = createSignal(here(), {
  // a new URL for the same place isn't a change, which would load the page's data again
  equals: (a, b) => a.href === b.href,
});

// the current history entry's place among the app's, to go back to it if leaving is refused
let at: number = history.state?.at ?? 0;

// identifies a history entry, e.g. for Page to find where it was scrolled to
const entry = () => ({ entry: Math.random(), at });

// asked before the page is left, e.g. while it has unsaved changes
const asks = new Set<{ message: string }>(),
  onUnload = (event: Event) => event.preventDefault(),
  beforeNavigate = (message: string) => {
    const ask = { message };
    asks.add(ask);
    addEventListener("beforeunload", onUnload);
    return () => {
      asks.delete(ask);
      if (!asks.size) removeEventListener("beforeunload", onUnload);
    };
  },
  // pages go by the path, so a #hash or a query parameter doesn't leave one; asked once for all
  mayLeave = (pathname: string) => {
    const [ask] = asks;
    return !ask || pathname === route().pathname || confirm(ask.message);
  };

// to a url as the browser knows it
const go = (dest: URL) => {
    // a #hash on this page, which the browser scrolls to, as it would a link to it, even if
    // it's already the address
    if (dest.hash && dest.href.split("#")[0] === location.href.split("#")[0]) {
      if (dest.href !== location.href) return location.assign(dest);
      return document.getElementById(decodeURIComponent(dest.hash.slice(1)))?.scrollIntoView();
    }
    if (dest.href === location.href) return;
    if (dest.origin === location.origin) {
      if (!mayLeave(inApp(dest).pathname)) return;
      at++;
      history.pushState(entry(), "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.assign(dest);
  },
  navigate = (href: string) => go(new URL(relative(href), location.href)),
  redirect = (href: string) => {
    const dest = new URL(relative(href), location.href);
    if (dest.origin === location.origin) {
      history.replaceState(entry(), "", dest);
      dispatchEvent(new Event("popstate"));
    } else location.replace(dest);
  };

addEventListener("DOMContentLoaded", () => {
  dispatchEvent(new Event("popstate"));
});

// a query parameter, e.g. the tab open in a Tabs, kept in the address so a link or a reload opens
// it; read from route(), and set in place, past popstate, so it's not a navigation: Back leaves
// the page, and its scroll and data are left alone
const param = (name: string) => route().searchParams.get(name) ?? undefined,
  setParam = (name: string, value: string | undefined) => {
    const url = new URL(location.href);
    if (value === undefined) url.searchParams.delete(name);
    else url.searchParams.set(name, value);
    if (url.href === location.href) return;
    history.replaceState(history.state, "", url);
    setRoute(here());
  };

// the first is the page loading, rather than a navigation
let changes = 0;
const navigated = () => changes > 1;

// set while going back to a page that wasn't left, which isn't a navigation
let returning = false;

addEventListener("popstate", (event) => {
  // the browser's own, e.g. Back, which has already changed the address
  if (event.isTrusted) {
    const to: number = history.state?.at ?? at + 1;
    if (returning || (to !== at && !mayLeave(here().pathname))) {
      event.stopImmediatePropagation();
      returning = !returning;
      if (returning) history.go(at - to);
      return;
    }
    at = to;
  }
  changes++;
  // the first, or one for a #hash, which the browser adds and scrolls to
  if (!history.state?.entry) history.replaceState(entry(), "");
  setRoute(here());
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
  const dest = new URL(anchor.href);
  // elsewhere on the same site, outside the app, e.g. beside its base
  if (dest.origin === location.origin && !within(dest)) return;
  event.preventDefault();
  // after the next frame's painted, so what the click starts, e.g. the Sidebar's bar sliding,
  // is under way before the page it opens is drawn, which holds up the main thread
  requestAnimationFrame(() => setTimeout(() => go(dest)));
});

export { beforeNavigate, route, navigate, navigated, param, redirect, relative, setParam };
