import { match, rank } from "@dragonwocky/psyche";
import { Palette, type Command, mod, setScheme, toggleScheme } from "@dragonwocky/sparks";
import Contrast from "@lucide/solid/icons/contrast";
import Folder from "@lucide/solid/icons/folder";
import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { createSignal } from "solid-js";

const commands: Command[] = [
  { group: "Go to", label: "Home", icon: () => <House />, href: "/" },
  { group: "Go to", label: "Inbox", icon: () => <Inbox />, href: "/inbox" },
  {
    group: "Action",
    label: "Toggle theme",
    icon: () => <Contrast />,
    run: toggleScheme,
    shortcut: [mod, "⇧", "L"],
  },
  {
    group: "Action",
    label: "Use system theme",
    icon: () => <SunMoon />,
    run: () => setScheme("system"),
  },
];

// a stand-in for fetching them, when it's opened rather than on every page
const [projects, setProjects] = createSignal<Command[]>([]),
  loadProjects = async () =>
    setProjects(
      ["Website", "Mobile app"].map((label) => ({
        group: "Projects",
        label,
        icon: () => <Folder />,
        href: `/projects/${label.toLowerCase().replace(" ", "-")}`,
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
  return <Palette search={search} onOpen={loadProjects} />;
}
