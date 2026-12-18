import {
  type PaletteItem,
  ctrl,
  mod,
  toggleSidebar,
  toggleTheme,
  setTheme,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { BlocksIcon } from "@solar-icons/solid-v2/bold/blocks";
import { ContrastIcon } from "@solar-icons/solid-v2/bold/contrast";
import { DisplayIcon } from "@solar-icons/solid-v2/bold/display";
import { MoonIcon } from "@solar-icons/solid-v2/bold/moon";
import { SidebarIcon } from "@solar-icons/solid-v2/bold/sidebar";
import { SunIcon } from "@solar-icons/solid-v2/bold/sun";
import { createSignal } from "solid-js";

import { docs } from "./docs";
import { topics } from "./topics";

// whether the site's search is open: by its shortcut, the Sidebar's Search, or a 404's button
const [searching, setSearching] = createSignal(false);

const slug = (str: string) => str.toLowerCase().replaceAll(" ", "-"),
  // a utility's name is lowercase, as it's a function or a module's, e.g. comark
  isUtility = (name: string) => /^[a-z]/.test(name),
  // a component's or type's page, or a utility's
  hrefOf = (name: string) => `/${isUtility(name) ? "utilities" : "reference"}/${slug(name)}`,
  // a topic's guide; the first is the home page
  guideOf = (topic: string) => (topic === topics[0].name ? "/" : `/quick-start/${slug(topic)}`),
  commands: PaletteItem[] = [
    ...topics.map(({ name, icon: TopicIcon }) => ({
      group: "Quick start",
      label: name,
      icon: () => <TopicIcon />,
      href: guideOf(name),
    })),
    // every component, type and utility
    ...docs.map(({ name }) => ({
      group: isUtility(name) ? "Utilities" : "Reference",
      label: name,
      icon: () => <BlocksIcon />,
      href: hrefOf(name),
    })),
    {
      group: "Actions",
      label: "Toggle theme",
      icon: () => <ContrastIcon />,
      run: toggleTheme,
      shortcut: [mod, "⇧", "L"],
    },
    {
      group: "Actions",
      label: "Use light theme",
      icon: () => <SunIcon />,
      run: () => setTheme("light"),
    },
    {
      group: "Actions",
      label: "Use dark theme",
      icon: () => <MoonIcon />,
      run: () => setTheme("dark"),
    },
    {
      group: "Actions",
      label: "Use system theme",
      icon: () => <DisplayIcon />,
      run: () => setTheme("system"),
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

export { guideOf, hrefOf, isUtility, search, slug, searching, setSearching };
