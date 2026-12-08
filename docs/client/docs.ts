import type { Component } from "solid-js";

type Prop = { name: string; type: string; default?: string; description: string };

// a component's page, written by hand
// shortcut: hand-written props, upgrade to TS extraction if they drift
type Doc = {
  // Shell is the app's frame; Navigation picks what's shown in it; Layout is what's laid out in a
  // page; Utilities are the functions and types the components are built on
  group:
    | "Shell"
    | "Navigation"
    | "Layout"
    | "Typography"
    | "Actions"
    | "Forms"
    | "Status"
    | "Overlays"
    | "Utilities";
  description: string;
  // when it isn't the file's default export
  imports?: string;
  // keys that work without being set up
  shortcuts?: { keys: string[]; does: string }[];
  // how it looks and behaves
  design?: string[];
  // a utility's are its exports
  props: Prop[];
  // its elements, roles and keys, as read by screen readers and used from the keyboard
  semantics?: string[];
  dos?: string[];
  donts?: string[];
};

// without render, its code is only shown: it's this site's shell, so a second would clash
type Example = { dir: string; name: string; title: string; render?: Component; source: string };

// one of each is already on every page, e.g. a second Sidebar would make the page inert
const shell = ["Palette", "Page", "Route", "Shell", "Sidebar"],
  pages = import.meta.glob<Doc>("../pages/*.tsx", { eager: true, import: "default" }),
  rendered = import.meta.glob<Component>("../examples/*/*.tsx", { eager: true, import: "default" }),
  sources = import.meta.glob<string>("../examples/*/*.tsx", {
    eager: true,
    import: "default",
    query: "?raw",
  });

const nameOf = (path: string) =>
    path
      .split("/")
      .at(-1)!
      .replace(/\.tsx$/, ""),
  // examples are ordered by a number before their title, e.g. 1-accent.tsx
  titleOf = (file: string) => {
    const words = file.replace(/^\d+-/, "").replaceAll("-", " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
  };

const docs = Object.entries(pages)
    .map(([path, doc]) => ({ name: nameOf(path), ...doc }))
    .sort((a, b) => a.name.localeCompare(b.name)),
  examples = (dir: string): Example[] =>
    Object.keys(rendered)
      .filter((path) => path.split("/").at(-2) === dir)
      .sort()
      .map((path) => ({
        dir,
        name: nameOf(path),
        title: titleOf(nameOf(path)),
        render: shell.includes(dir) ? undefined : rendered[path],
        source: sources[path],
      }));

const groups: Doc["group"][] = [
  "Shell",
  "Navigation",
  "Layout",
  "Typography",
  "Actions",
  "Forms",
  "Status",
  "Overlays",
  "Utilities",
];

export { docs, examples, groups, type Doc, type Example, type Prop };
