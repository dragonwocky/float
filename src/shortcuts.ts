// userAgentData is chromium only, so others fall back to the deprecated platform
const platform = (
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform
    || navigator.platform
  ).toLowerCase(),
  // the platform's modifier: ⌘ on Apple devices, Ctrl elsewhere
  mod = /mac|darwin|iphone|ipad/.test(platform) ? "⌘" : "Ctrl",
  // not mod, as ⌘[ goes back
  ctrl = mod === "⌘" ? "⌃" : "Ctrl",
  alt = mod === "⌘" ? "⌥" : "Alt";

const names: Record<string, string> = {
    "⌘": "Meta",
    Ctrl: "Control",
    "⌃": "Control",
    "⇧": "Shift",
    "⌥": "Alt",
    Esc: "Escape",
  },
  // keys as Kbd shows them, e.g. [mod, "⇧", "L"], as aria-keyshortcuts reads them
  ariaKeys = (keys: string[]) => keys.map((key) => names[key] ?? key).join("+");

// as if the keys were pressed, for the page's listeners; the browser's own shortcuts don't run
const press = (keys: string[]) => {
  const pressed = keys.map((key) => names[key] ?? key),
    key = pressed.at(-1)!,
    shiftKey = pressed.includes("Shift");
  document.body.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: key.length === 1 && !shiftKey ? key.toLowerCase() : key,
      metaKey: pressed.includes("Meta"),
      ctrlKey: pressed.includes("Control"),
      altKey: pressed.includes("Alt"),
      shiftKey,
      bubbles: true,
      cancelable: true,
    }),
  );
};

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

export { alt, ariaKeys, ctrl, isShortcut, mod, press };
