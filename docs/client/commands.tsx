import {
  type PaletteItem,
  ctrl,
  mod,
  toggleSidebar,
  toggleScheme,
  setScheme,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { BlocksIcon } from "@solar-icons/solid-v2/bold/blocks";
import { ContrastIcon } from "@solar-icons/solid-v2/bold/contrast";
import { DisplayIcon } from "@solar-icons/solid-v2/bold/display";
import { MoonIcon } from "@solar-icons/solid-v2/bold/moon";
import { Palette2Icon } from "@solar-icons/solid-v2/bold/palette-2";
import { RocketIcon } from "@solar-icons/solid-v2/bold/rocket";
import { SidebarIcon } from "@solar-icons/solid-v2/bold/sidebar";
import { SunIcon } from "@solar-icons/solid-v2/bold/sun";
import { Widget5Icon } from "@solar-icons/solid-v2/bold/widget-5";
import { createSignal } from "solid-js";

import { docPages } from "./docs";

// whether the site's search is open: by its shortcut, the Sidebar's Search, or a 404's button
const [searching, setSearching] = createSignal(false);

const slug = (str: string) => str.toLowerCase().replaceAll(" ", "-"),
  // a component's page, or a part's section of it
  hrefOf = (page: string, part?: string) => `/${slug(page)}${part ? `#${slug(part)}` : ""}`,
  commands: PaletteItem[] = [
    ...[
      { label: "Getting started", href: "/", icon: () => <RocketIcon /> },
      { label: "Theming", href: "/theming", icon: () => <Palette2Icon /> },
      { label: "Editor components", href: "/editor-components", icon: () => <Widget5Icon /> },
    ].map(({ label, icon, href }) => ({ group: "Pages", label, icon, href })),
    // every component, its parts at their sections of its page
    ...docPages.flatMap((page) =>
      page.map(({ name }, i) => ({
        group: "Components",
        label: name,
        icon: () => <BlocksIcon />,
        href: hrefOf(page[0].name, i ? name : undefined),
      })),
    ),
    {
      group: "Actions",
      label: "Toggle theme",
      icon: () => <ContrastIcon />,
      run: toggleScheme,
      shortcut: [mod, "⇧", "L"],
    },
    {
      group: "Actions",
      label: "Use light theme",
      icon: () => <SunIcon />,
      run: () => setScheme("light"),
    },
    {
      group: "Actions",
      label: "Use dark theme",
      icon: () => <MoonIcon />,
      run: () => setScheme("dark"),
    },
    {
      group: "Actions",
      label: "Use system theme",
      icon: () => <DisplayIcon />,
      run: () => setScheme("system"),
    },
    {
      group: "Actions",
      label: "Toggle sidebar",
      icon: () => <SidebarIcon />,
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
