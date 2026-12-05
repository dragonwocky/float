import PanelLeft from "@lucide/solid/icons/panel-left";
import Shapes from "@lucide/solid/icons/shapes";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { match, rank } from "psyche";
import type { Command } from "sparks/Commands";
import { shortcuts } from "sparks/shortcuts";
import { toggleSidebar } from "sparks/Sidebar";
import { toggleScheme } from "sparks/theme";

import { components, groups } from "./docs";
import { pageExamples } from "./Examples";
import { examplesIcon, groupSlug, pages } from "./pages";

const commands: Command[] = [
  ...[
    ...pages,
    ...groups.map((group) => ({
      label: group,
      href: `/${groupSlug(group)}`,
      icon: () => <Shapes />,
    })),
    { label: "Examples", href: "/examples", icon: examplesIcon },
  ].map(({ label, icon, href }) => ({ group: "Go to", label, icon, href })),
  ...pageExamples.map(({ name, title }) => ({
    group: "Example",
    label: title,
    icon: examplesIcon,
    href: `/examples/${name}`,
  })),
  ...components.map(({ name, group }) => ({
    group: "Component",
    label: name,
    icon: () => <Shapes />,
    href: `/${groupSlug(group)}/${name}`,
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

export { search };
