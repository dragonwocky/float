// userAgentData is chromium only, so others fall back to the deprecated platform
const platform = (
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform
    || navigator.platform
  ).toLowerCase(),
  // the platform's modifier: ⌘ on Apple devices, Ctrl elsewhere
  mod = /mac|darwin|iphone|ipad/.test(platform) ? "⌘" : "Ctrl",
  aria = mod === "⌘" ? "Meta" : "Control",
  shortcuts = {
    commands: { keys: [mod, "K"], aria: `${aria}+K` },
    theme: { keys: [mod, "⇧", "L"], aria: `${aria}+Shift+L` },
    // not mod, as ⌘[ goes back
    sidebar: { keys: [mod === "⌘" ? "⌃" : "Ctrl", "["], aria: "Control+[" },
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

export { isShortcut, mod, shortcuts };
