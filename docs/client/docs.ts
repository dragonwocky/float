import type { Component } from "solid-js";

type Prop = { name: string; type: string; default?: string; description: string };

// a component's page, written by hand: its props are read from its types, by the Vite plugin
type Doc = {
  // Shell is the app's frame; Navigation picks what's shown in it; Layout is what's laid out in a
  // page; Views are the cards and frames what's shown sits in, e.g. files, text, or nothing yet,
  // and Overlays the ones above it; Forms are fields typed into, Choices fields chosen from;
  // Editors are larger things written or arranged in a frame of their own; Status says what
  // something is, Progress how far along; Utilities are the functions and types the components
  // are built on
  group:
    | "Shell"
    | "Navigation"
    | "Layout"
    | "Typography"
    | "Images"
    | "Lists and tables"
    | "Views"
    | "Overlays"
    | "Actions"
    | "Forms"
    | "Choices"
    | "Date and time"
    | "Editors"
    | "Status"
    | "Progress"
    | "Utilities";
  description: string;
  // what it's for and how to use it, in short paragraphs split at blank lines
  summary?: string;
  // when it isn't the file's default export
  imports?: string;
  // keys that work without being set up
  shortcuts?: { keys: string[]; does: string }[];
  // a utility's functions and types, or a component's, e.g. Toaster's toast, written by hand
  exports?: Prop[];
};

// without render, its code is only shown: it's this site's shell, so a second would clash
type Example = { dir: string; name: string; title: string; render?: Component; source: string };

// one of each is already on every page, e.g. a second Sidebar would make the page inert
const shell = ["Page", "Route", "Shell", "Sidebar"],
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

// each group's pages in reading order, what's used together; a component's parts, and what's
// used with it, share its page, after it
const order: string[][] = (
  [
    ["Shell", ["Sidebar", "SidebarGroup", "SidebarItem"], "Page"],
    ["Route", "Section", "Tabs", "Pagination", ["Palette", "PaletteEmpty"]],
    ["Stack", "Separator", "AspectRatio", "ScrollArea"],
    ["Heading", "Title", "Text", "Link", ["Kbd", "KbdGroup"]],
    ["Icon", ["Avatar", "AvatarGroup"], "Profile"],
    [["List", "ListRow", "ListEmpty"], ["Table", "TableEmpty"], "Bulleted", "Numbered"],
    [
      ["Surface", "SurfaceLayer"],
      ["Frame", "View"],
      "Code",
      "Markdown",
      ["Canvas", "CanvasLayer"],
      "Empty",
    ],
    ["Modal", "Dialog", ["Popover", "PopoverTrigger", "PopoverContent"], "Tooltip"],
    [
      "Button",
      "ControlGroup",
      "Shortcut",
      ["Menu", "MenuTrigger", "MenuItems", "MenuGroup"],
      ["ContextMenu", "ContextMenuTrigger", "ContextMenuItems"],
    ],
    [
      "Form",
      "Field",
      "Fieldset",
      "Input",
      "Textarea",
      ["Secret", "SecretInput"],
      "Search",
      "FileDrop",
    ],
    ["Select", "TagInput", "Checkbox", "Switch", "Radios", "Segmented", "Slider"],
    ["Calendar", ["DateInput", "DateRangeInput"], "TimeInput"],
    ["Editor", "CodeEditor", "RichEditor", "TableEditor", "ListEditor"],
    ["Badge", "Dot", "Notice", "Toaster"],
    ["Spinner", "Skeleton", "Progress", "Meter"],
    [
      ["comark", "fromComark"],
      ["diff", "splitMerge"],
      "locale",
      "motion",
      "router",
      "scheme",
      "shortcuts",
    ],
  ] as (string | string[])[][]
)
  .flat()
  .map((page) => [page].flat());

type Docs = (Doc & { name: string })[];

const named = Object.fromEntries(
    Object.entries(pages).map(([path, doc]) => [nameOf(path), { name: nameOf(path), ...doc }]),
  ),
  // a page for each component, with its parts
  docPages: Docs[] = order.map((names) => names.map((name) => named[name])),
  docs = docPages.flat(),
  examples = (dir: string): Example[] =>
    Object.keys(rendered)
      .filter((path) => path.split("/").at(-2) === dir)
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map((path) => ({
        dir,
        name: nameOf(path),
        title: titleOf(nameOf(path)),
        render: shell.includes(dir) ? undefined : rendered[path],
        source: sources[path],
      }));
// a new doc is placed by hand, so it's never left out unnoticed
for (const name in named)
  if (!docs.some((doc) => doc.name === name))
    throw new Error(`docs: add ${name} to the pages' order`);

const groups: Doc["group"][] = [
  "Shell",
  "Navigation",
  "Layout",
  "Typography",
  "Images",
  "Lists and tables",
  "Views",
  "Overlays",
  "Actions",
  "Forms",
  "Choices",
  "Date and time",
  "Editors",
  "Status",
  "Progress",
  "Utilities",
];

export { docPages, docs, examples, groups, type Doc, type Docs, type Example, type Prop };
