// userAgentData is chromium only, so others fall back to the deprecated platform
const platform = (
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform
    || navigator.platform
  ).toLowerCase(),
  // the platform's modifier: ⌘ on Apple devices, Ctrl elsewhere
  mod = /mac|darwin|iphone|ipad/.test(platform) ? "⌘" : "Ctrl",
  // not mod, as ⌘[ goes back
  ctrl = mod === "⌘" ? "⌃" : "Ctrl";

// keys as Kbd shows them, e.g. [mod, "⇧", "L"], as aria-keyshortcuts reads them
const ariaKeys = (keys: string[]) =>
  keys
    .map(
      (key) =>
        ({ "⌘": "Meta", Ctrl: "Control", "⌃": "Control", "⇧": "Shift", "⌥": "Alt" })[key] ?? key,
    )
    .join("+");

// with exactly these modifiers, where mod is ctrl or cmd
const isShortcut = (
  event: KeyboardEvent,
  key: string,
  modifiers: { mod?: boolean; shift?: boolean; alt?: boolean } = {},
) =>
  event.key.toLowerCase() === key.toLowerCase()
  && (event.metaKey || event.ctrlKey) === !!modifiers.mod
  && event.shiftKey === !!modifiers.shift
  && event.altKey === !!modifiers.alt;

export { ariaKeys, ctrl, isShortcut, mod };
