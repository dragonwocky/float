import { match, rank } from "@dragonwocky/psyche";
import { type Command, mod, toggleSidebar, toggleScheme, setScheme } from "@dragonwocky/sparks";
import Contrast from "@lucide/solid/icons/contrast";
import Moon from "@lucide/solid/icons/moon";
import PaletteIcon from "@lucide/solid/icons/palette";
import PanelLeft from "@lucide/solid/icons/panel-left";
import Rocket from "@lucide/solid/icons/rocket";
import Shapes from "@lucide/solid/icons/shapes";
import Sun from "@lucide/solid/icons/sun";
import SunMoon from "@lucide/solid/icons/sun-moon";

import { docs, groups } from "./docs";

const slug = (str: string) => str.toLowerCase().replaceAll(" ", "-"),
  commands: Command[] = [
    ...[
      { label: "Getting started", href: "/", icon: () => <Rocket /> },
      { label: "Theming", href: "/theming", icon: () => <PaletteIcon /> },
      ...groups.map((group) => ({
        label: group,
        href: `/${slug(group)}`,
        icon: () => <Shapes />,
      })),
    ].map(({ label, icon, href }) => ({ group: "Go to", label, icon, href })),
    ...docs.map(({ name, group }) => ({
      group: "Component",
      label: name,
      icon: () => <Shapes />,
      href: `/${slug(group)}/${name}`,
    })),
    {
      group: "Action",
      label: "Toggle theme",
      icon: () => <Contrast />,
      run: toggleScheme,
      shortcut: [mod, "⇧", "L"],
    },
    {
      group: "Action",
      label: "Use light theme",
      icon: () => <Sun />,
      run: () => setScheme("light"),
    },
    {
      group: "Action",
      label: "Use dark theme",
      icon: () => <Moon />,
      run: () => setScheme("dark"),
    },
    {
      group: "Action",
      label: "Use system theme",
      icon: () => <SunMoon />,
      run: () => setScheme("system"),
    },
    {
      group: "Action",
      label: "Toggle sidebar",
      icon: () => <PanelLeft />,
      run: toggleSidebar,
      shortcut: [mod === "⌘" ? "⌃" : "Ctrl", "["],
    },
  ];

const search = (typed: string) =>
  typed
    ? rank(
        commands.map((command) => ({
          command,
          score: match(typed, `${command.label} ${command.group}`).score,
        })),
      ).map(({ command }) => command)
    : commands;

export { search, slug };
