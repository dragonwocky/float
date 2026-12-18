import type { Component } from "solid-js";

type Prop = { name: string; type: string; default?: string; description: string };

// a component's page, written by hand: its props are read from its types, by the Vite plugin
type Doc = {
  description: string;
  // what it's for and how to use it, in short paragraphs split at blank lines
  summary?: string;
  // when it isn't the file's default export
  imports?: string;
  // why its API may still change in a minor release, if it may
  unstable?: string;
  // keys that work without being set up
  shortcuts?: { keys: string[]; does: string }[];
  // a utility's functions and types, or a component's, e.g. Toaster's toast, written by hand
  exports?: Prop[];
};

// without render, its code is only shown: it's this site's shell, so a second would clash
// uses: the pages of what it imports from float, other than its own
type Example = {
  dir: string;
  name: string;
  title: string;
  render?: Component;
  source: string;
  uses: string[];
};

// one of each is already on every page, e.g. a second Sidebar would make the page inert, so an
// example with one is only shown as code
const shell = /<(Page|Route|Shell|Sidebar)\b/,
  pages = import.meta.glob<Doc>("../pages/*.tsx", { eager: true, import: "default" }),
  // a page's examples are in a folder named for it, and a guide's in quick-start/, e.g. quick-start/forms
  rendered = import.meta.glob<Component>("../examples/**/*.tsx", {
    eager: true,
    import: "default",
  }),
  sources = import.meta.glob<string>("../examples/**/*.tsx", {
    eager: true,
    import: "default",
    query: "?raw",
  });

// the names an example imports from float, types too, in the order they're written
const importsOf = (source: string) =>
    [
      ...source.matchAll(
        /import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*"@dragonwocky\/float(?:\/[\w-]+)?"/g,
      ),
    ]
      .flatMap(([, names]) => names.split(","))
      .map((name) => name.replace(/^\s*type\s+/, "").trim())
      .filter(Boolean),
  nameOf = (path: string) =>
    path
      .split("/")
      .at(-1)!
      .replace(/\.tsx$/, ""),
  // examples are ordered by a number before their title, e.g. 1-accent.tsx
  titleOf = (file: string) => {
    const words = file.replace(/^\d+-/, "").replaceAll("-", " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
  };

const named = Object.fromEntries(
    Object.entries(pages).map(([path, doc]) => [nameOf(path), { name: nameOf(path), ...doc }]),
  ),
  examples = (dir: string): Example[] =>
    Object.keys(rendered)
      .filter((path) => path.split("/").slice(2, -1).join("/") === dir)
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map((path) => ({
        dir,
        name: nameOf(path),
        title: titleOf(nameOf(path)),
        render: shell.test(sources[path]) ? undefined : rendered[path],
        source: sources[path],
        uses: [
          ...new Set(
            importsOf(sources[path])
              .map((name) => pageOf[name])
              .filter((page) => page && page !== dir),
          ),
        ],
      }));

// the page that documents each name imported from float: its own, or the one whose imports list it,
// e.g. toast's is Toaster's
const pageOf: Record<string, string> = Object.fromEntries(
  Object.values(named).flatMap((doc) => [
    ...(doc.imports ? importsOf(doc.imports) : []).map((name) => [name, doc.name]),
    [doc.name, doc.name],
  ]),
);

// every page, in the order they're listed, case aside
const docs = Object.values(named).sort((a, b) =>
  a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
);

export { docs, examples, type Doc, type Example, type Prop };
