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
  // what it's for and how to use it, in a paragraph
  summary?: string;
  // when it isn't the file's default export
  imports?: string;
  // keys that work without being set up
  shortcuts?: { keys: string[]; does: string }[];
  // a utility's are its exports
  props: Prop[];
};

// without render, its code is only shown: it's this site's shell, so a second would clash
type Example = { dir: string; name: string; title: string; render?: Component; source: string };

// one of each is already on every page, e.g. a second Sidebar would make the page inert
const shell = ["Command", "Page", "Route", "Shell", "Sidebar"],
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

// each group's pages in reading order: what's used together, and a component's parts after it
const order = [
  ["Shell", "Sidebar", "SidebarGroup", "SidebarItem", "Page", "Command"],
  ["Route", "Section", "Tabs", "Pagination", "Palette", "PaletteEmpty"],
  ["Stack", "Surface", "SurfaceInner", "Separator", "AspectRatio", "ScrollArea"],
  ["List", "ListRow", "ListEmpty", "Table", "TableEmpty", "Canvas", "CanvasLayer", "Profile"],
  ["Heading", "Title", "Text", "Link", "Points", "Kbd", "KbdGroup", "Code", "Icon"],
  ["Avatar", "AvatarGroup"],
  [
    "Button",
    "ControlGroup",
    "Shortcut",
    "Menu",
    "MenuTrigger",
    "MenuItems",
    "MenuGroup",
    "ContextMenu",
    "ContextMenuTrigger",
    "ContextMenuItems",
  ],
  ["Form", "Field", "Fieldset", "Input", "Textarea", "Secret", "SecretInput", "Search"],
  ["Select", "Combobox", "Checkbox", "Switch", "Radios", "Segmented", "Slider"],
  ["Date", "DateRange", "Calendar", "Time", "FileDrop", "CodeEditor", "TableEditor"],
  ["Badge", "Dot", "Notice", "Toaster", "Spinner", "Skeleton", "Progress", "Meter"],
  ["Modal", "Dialog", "Popover", "PopoverTrigger", "PopoverContent", "Tooltip"],
  ["locale", "motion", "router", "scheme", "shortcuts"],
].flat();

const docs = Object.entries(pages)
    .map(([path, doc]) => {
      const name = nameOf(path);
      // a new page is placed by hand, so it's never left at the end unnoticed
      if (!order.includes(name)) throw new Error(`docs: add ${name} to the pages' order`);
      return { name, ...doc };
    })
    .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name)),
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
