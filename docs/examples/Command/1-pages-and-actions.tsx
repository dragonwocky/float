import {
  Command,
  Palette,
  type PaletteItem,
  mod,
  setScheme,
  toggleScheme,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import Contrast from "@lucide/solid/icons/contrast";
import Folder from "@lucide/solid/icons/folder";
import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { createSignal } from "solid-js";

const commands: PaletteItem[] = [
  { group: "Pages", label: "Home", icon: () => <House />, href: "#" },
  { group: "Pages", label: "Inbox", icon: () => <Inbox />, href: "#" },
  {
    group: "Actions",
    label: "Toggle theme",
    icon: () => <Contrast />,
    run: toggleScheme,
    shortcut: [mod, "⇧", "L"],
  },
  {
    group: "Actions",
    label: "Use system theme",
    icon: () => <SunMoon />,
    run: () => setScheme("system"),
  },
];

// a stand-in for fetching them, when it's opened rather than on every page
const [projects, setProjects] = createSignal<PaletteItem[]>([]),
  loadProjects = async () =>
    setProjects(
      ["Website", "Mobile app"].map((label) => ({
        group: "Projects",
        label,
        icon: () => <Folder />,
        href: "#",
      })),
    );

// every command until something's typed, then the best matches first
const search = (typed: string) =>
  typed
    ? rank(
        [...commands, ...projects()].map((command) => ({
          command,
          score: match(typed, `${command.label} ${command.group}`).score,
        })),
      ).map(({ command }) => command)
    : [...commands, ...projects()];

export default function PagesAndActions() {
  return (
    <Command label="Search" shortcut={[mod, "K"]} onOpen={loadProjects}>
      <Palette search={search} />
    </Command>
  );
}
