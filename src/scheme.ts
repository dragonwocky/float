import { createSignal } from "solid-js";

import { stored } from "./storage";

type Scheme = "light" | "dark";

const KEY = "sp-color-scheme",
  device = matchMedia("(prefers-color-scheme: dark)"),
  deviceScheme = (): Scheme => (device.matches ? "dark" : "light"),
  kept = (): Scheme | undefined => {
    const scheme = stored.get(KEY);
    return scheme === "light" || scheme === "dark" ? scheme : undefined;
  },
  [scheme, setShown] = createSignal<Scheme>(kept() ?? deviceScheme());

// keeps the scheme given, then applies the one kept, or the device's. the device's is followed
// by the stylesheet, with no class, so it's right before this runs and as the device changes
const setScheme = (to?: Scheme) => {
    if (to) stored.set(KEY, to);
    const chosen = kept(),
      root = document.documentElement.classList;
    root.toggle("light", chosen === "light");
    root.toggle("dark", chosen === "dark");
    setShown(chosen ?? deviceScheme());
  },
  toggleScheme = () => setScheme(scheme() === "dark" ? "light" : "dark");

// applied once loaded, outside any component, as writes in one aren't allowed; then the
// device's changes, which the stylesheet follows without a choice, for scheme() to follow
setScheme();
device.addEventListener("change", () => setScheme());

export { scheme, setScheme, toggleScheme, type Scheme };
