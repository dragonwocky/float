import { createSignal } from "solid-js";

import { stored } from "./storage";

type Scheme = "light" | "dark";
// system follows the device's
type SchemeChoice = Scheme | "system";

const KEY = "fl-color-scheme",
  device = matchMedia("(prefers-color-scheme: dark)"),
  kept = (): SchemeChoice => {
    const choice = stored.get(KEY);
    return choice === "light" || choice === "dark" ? choice : "system";
  },
  shown = (choice: SchemeChoice): Scheme =>
    choice === "system" ? (device.matches ? "dark" : "light") : choice,
  // the one chosen, and the one shown
  [scheme, setChoice] = createSignal<SchemeChoice>(kept()),
  [getScheme, setShown] = createSignal<Scheme>(shown(kept()));

// keeps the choice given, then applies the one kept. system is followed by the stylesheet, with no
// class, so it's right before this runs and as the device changes
const setScheme = (to?: SchemeChoice) => {
    if (to) stored.set(KEY, to);
    const chosen = kept(),
      root = document.documentElement.classList;
    root.toggle("light", chosen === "light");
    root.toggle("dark", chosen === "dark");
    setChoice(chosen);
    setShown(shown(chosen));
  },
  // the other of light and dark, from the one shown, e.g. the device's on system
  toggleScheme = () => setScheme(getScheme() === "dark" ? "light" : "dark");

// applied once loaded, outside any component, as writes in one aren't allowed; then the
// device's changes, which the stylesheet follows without a choice, for getScheme() to follow
setScheme();
device.addEventListener("change", () => setScheme());

export { getScheme, scheme, setScheme, toggleScheme, type Scheme, type SchemeChoice };
