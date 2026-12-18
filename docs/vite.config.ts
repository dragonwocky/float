import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

import { readProps } from "./props.ts";

const id = "virtual:props";

// each component's props, read from float's types, and read again as its source changes
const props = (): Plugin => ({
  name: "float-props",
  resolveId: (source) => (source === id ? `\0${id}` : undefined),
  load(loaded) {
    if (loaded !== `\0${id}`) return;
    const all = readProps();
    for (const [component, list] of Object.entries(all))
      for (const prop of list)
        if (!prop.description)
          this.error(`${component}.${prop.name} has no /** */ comment, at ${prop.file}`);
    // what the docs draw, without where each is declared
    const shown = Object.fromEntries(
      Object.entries(all).map(([component, list]) => [
        component,
        list.map(({ name, type, default: fallback, description }) => ({
          name,
          type,
          default: fallback,
          description,
        })),
      ]),
    );
    return `export default ${JSON.stringify(shown)};`;
  },
  // a source file's change can change a prop, so the props are sent again with it
  handleHotUpdate({ file, server, modules }) {
    const virtual = server.moduleGraph.getModuleById(`\0${id}`);
    if (!file.includes("/src/") || !virtual) return;
    server.moduleGraph.invalidateModule(virtual);
    return [...modules, virtual];
  },
});

export default defineConfig({
  plugins: [tailwindcss(), solid(), props()],
});
