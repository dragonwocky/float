import PanelLeft from "@lucide/solid/icons/panel-left";
import Shapes from "@lucide/solid/icons/shapes";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { match, rank } from "psyche";
import type { Command } from "sparks/CommandMenu";
import { shortcuts } from "sparks/shortcuts";
import { toggleSidebar } from "sparks/Sidebar";
import { toggleScheme } from "sparks/theme";

import { components } from "./docs";
import { pageExamples } from "./Examples";
import { examplesIcon, pages } from "./pages";

const commands: Command[] = [
  ...[
    ...pages,
    { label: "Components", href: "/components", icon: () => <Shapes /> },
    { label: "Examples", href: "/examples", icon: examplesIcon },
  ].map(({ label, icon, href }) => ({ group: "Go to", label, icon, href })),
  ...pageExamples.map(({ name, title }) => ({
    group: "Example",
    label: title,
    icon: examplesIcon,
    href: `/examples/${name}`,
  })),
  ...components.map(({ name }) => ({
    group: "Component",
    label: name,
    icon: () => <Shapes />,
    href: `/components/${name}`,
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
