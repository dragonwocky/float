import { platformModifier } from "psyche";

const mod = platformModifier(),
  aria = mod === "⌘" ? "Meta" : "Control",
  shortcuts = {
    commands: { keys: [mod, "K"], aria: `${aria}+K` },
    theme: { keys: [mod, "⇧", "L"], aria: `${aria}+Shift+L` },
    // not mod, as ⌘[ goes back
    sidebar: { keys: [mod === "⌘" ? "⌃" : "Ctrl", "["], aria: "Control+[" },
  };

export { shortcuts };
