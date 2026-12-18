import { createEffect, createRoot, createSignal } from "solid-js";

import { stored } from "./storage";

type Scheme = "light" | "dark";
// system follows the device's
type SchemeChoice = Scheme | "system";

// where the choice is kept: the app's, given to keepScheme, or the browser's storage
let keeper: { get: () => SchemeChoice | undefined; set: (choice: SchemeChoice) => void } = {
  get: () => {
    const choice = stored.get(KEY);
    return choice === "light" || choice === "dark" ? choice : undefined;
  },
  set: (choice) => stored.set(KEY, choice),
};

const KEY = "fl-color-scheme",
  device = matchMedia("(prefers-color-scheme: dark)"),
  kept = (): SchemeChoice => keeper.get() ?? "system",
  shown = (choice: SchemeChoice): Scheme =>
    choice === "system" ? (device.matches ? "dark" : "light") : choice,
  // the one chosen, and the one shown
  [scheme, setChoice] = createSignal<SchemeChoice>(kept()),
  [getScheme, setShown] = createSignal<Scheme>(shown(kept()));

// keeps the choice given, and applies it, or without one, the one kept. system is followed by the
// stylesheet, with no class, so it's right before this runs and as the device changes
const setScheme = (to?: SchemeChoice) => {
    if (to) keeper.set(to);
    const chosen = to ?? kept(),
      root = document.documentElement.classList;
    root.toggle("light", chosen === "light");
    root.toggle("dark", chosen === "dark");
    setChoice(chosen);
    setShown(shown(chosen));
  },
  // the other of light and dark, from the one shown, e.g. the device's on system
  toggleScheme = () => setScheme(getScheme() === "dark" ? "light" : "dark"),
  // the app keeps the choice, e.g. with its other settings on its server, in place of the
  // browser's storage: get reads it, undefined for system, set is given a new one, and it's
  // applied again as what get reads changes, e.g. once it's loaded
  keepScheme = (get: () => SchemeChoice | undefined, set: (choice: SchemeChoice) => void) => {
    keeper = { get, set };
    createRoot(() => createEffect(get, () => setScheme()));
  };

// applied once loaded, outside any component, as writes in one aren't allowed; then the
// device's changes, which the stylesheet follows without a choice, for getScheme() to follow
setScheme();
device.addEventListener("change", () => setScheme());

export { getScheme, keepScheme, scheme, setScheme, toggleScheme, type Scheme, type SchemeChoice };
