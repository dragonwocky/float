import {
  type PaletteItem,
  ctrl,
  mod,
  toggleSidebar,
  toggleScheme,
  setScheme,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import Contrast from "@lucide/solid/icons/contrast";
import Moon from "@lucide/solid/icons/moon";
import PaletteIcon from "@lucide/solid/icons/palette";
import PanelLeft from "@lucide/solid/icons/panel-left";
import Rocket from "@lucide/solid/icons/rocket";
import Shapes from "@lucide/solid/icons/shapes";
import Sun from "@lucide/solid/icons/sun";
import SunMoon from "@lucide/solid/icons/sun-moon";
import { createSignal } from "solid-js";

import { docPages } from "./docs";

// whether the site's search is open: by its shortcut, the Sidebar's Search, or a 404's button
const [searching, setSearching] = createSignal(false);

const slug = (str: string) => str.toLowerCase().replaceAll(" ", "-"),
  // a component's page, or a part's section of it
  hrefOf = (page: string, part?: string) => `/${slug(page)}${part ? `#${slug(part)}` : ""}`,
  commands: PaletteItem[] = [
    ...[
      { label: "Getting started", href: "/", icon: () => <Rocket /> },
      { label: "Theming", href: "/theming", icon: () => <PaletteIcon /> },
    ].map(({ label, icon, href }) => ({ group: "Pages", label, icon, href })),
    // every component, its parts at their sections of its page
    ...docPages.flatMap((page) =>
      page.map(({ name }, i) => ({
        group: "Components",
        label: name,
        icon: () => <Shapes />,
        href: hrefOf(page[0].name, i ? name : undefined),
      })),
    ),
    {
      group: "Actions",
      label: "Toggle theme",
      icon: () => <Contrast />,
      run: toggleScheme,
      shortcut: [mod, "⇧", "L"],
    },
    {
      group: "Actions",
      label: "Use light theme",
      icon: () => <Sun />,
      run: () => setScheme("light"),
    },
    {
      group: "Actions",
      label: "Use dark theme",
      icon: () => <Moon />,
      run: () => setScheme("dark"),
    },
    {
      group: "Actions",
      label: "Use system theme",
      icon: () => <SunMoon />,
      run: () => setScheme("system"),
    },
    {
      group: "Actions",
      label: "Toggle sidebar",
      icon: () => <PanelLeft />,
      run: toggleSidebar,
      shortcut: [ctrl, "["],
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

export { hrefOf, search, slug, searching, setSearching };
