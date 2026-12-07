import Palette from "@lucide/solid/icons/palette";
import PanelLeft from "@lucide/solid/icons/panel-left";
import Rocket from "@lucide/solid/icons/rocket";
import Shapes from "@lucide/solid/icons/shapes";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { match, rank } from "psyche";
import { type Command, shortcuts, toggleSidebar, toggleScheme } from "sparks";

import { docs, groups } from "./docs";

const slug = (str: string) => str.toLowerCase().replaceAll(" ", "-"),
  commands: Command[] = [
    ...[
      { label: "Getting started", href: "/", icon: () => <Rocket /> },
      { label: "Theming", href: "/theming", icon: () => <Palette /> },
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
      icon: () => <SunMoon />,
      run: toggleScheme,
      shortcut: shortcuts.theme.keys,
    },
    {
      group: "Action",
      label: "Toggle sidebar",
      icon: () => <PanelLeft />,
      run: toggleSidebar,
      shortcut: shortcuts.sidebar.keys,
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
