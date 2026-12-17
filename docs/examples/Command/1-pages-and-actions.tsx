import {
  Command,
  Palette,
  type PaletteItem,
  mod,
  setScheme,
  toggleScheme,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { ContrastIcon } from "@solar-icons/solid-v2/bold/contrast";
import { FolderIcon } from "@solar-icons/solid-v2/bold/folder";
import { HomeIcon } from "@solar-icons/solid-v2/bold/home";
import { InboxIcon } from "@solar-icons/solid-v2/bold/inbox";
import { MonitorIcon } from "@solar-icons/solid-v2/bold/monitor";
import { createSignal } from "solid-js";

const commands: PaletteItem[] = [
  { group: "Pages", label: "Home", icon: () => <HomeIcon />, href: "#" },
  { group: "Pages", label: "Inbox", icon: () => <InboxIcon />, href: "#" },
  {
    group: "Actions",
    label: "Toggle theme",
    icon: () => <ContrastIcon />,
    run: toggleScheme,
    shortcut: [mod, "⇧", "L"],
  },
  {
    group: "Actions",
    label: "Use system theme",
    icon: () => <MonitorIcon />,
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
        icon: () => <FolderIcon />,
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
