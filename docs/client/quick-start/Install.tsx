import { Code, Frame, Heading, Link, Notice, Stack, Text } from "@dragonwocky/float";
import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

const install = `pnpm add @dragonwocky/float solid-js @solidjs/web tailwindcss @solar-icons/solid-v2
pnpm add -D vite @solidjs/vite-plugin @tailwindcss/vite typescript`;

const files: Record<string, { lang: string; code: string }> = {
  "vite.config.ts": {
    lang: "ts",
    code: `import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({ plugins: [tailwindcss(), solid()] });`,
  },
  "tsconfig.json": {
    lang: "json",
    code: `{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "preserve",
    "jsxImportSource": "@solidjs/web",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}`,
  },
  "src/index.css": {
    lang: "css",
    code: `@import "@dragonwocky/float/index.css";`,
  },
  "index.html": {
    lang: "html",
    code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="/src/index.css" />
  </head>
  <body class="h-dvh">
    <div id="root" class="h-full"></div>
    <script type="module" src="/src/index.tsx"></script>
  </body>
</html>`,
  },
  "src/index.tsx": {
    lang: "tsx",
    code: `import { Page, Route, Shell, Sidebar, SidebarItem, Title } from "@dragonwocky/float";
import { HomeIcon } from "@solar-icons/solid-v2/bold/home";
import { render } from "@solidjs/web";

render(
  () => (
    <Shell>
      <Sidebar>
        <SidebarItem label="Home" href="/">
          <HomeIcon />
        </SidebarItem>
      </Sidebar>
      <Page>
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);`,
  },
};

// a step: its heading, what to do, then what it's done with
function Step(props: { title: string; children: JSX.Element }) {
  return (
    <Stack>
      <Heading level={3}>{props.title}</Heading>
      {props.children}
    </Stack>
  );
}

export default function Install() {
  return (
    <Stack gap="section">
      <Text>
        Float gives you the components an app or its docs are built from, each layered on the last,
        from a frame and its pages down to fields, menus and editors, all themed from one colour.
      </Text>
      <section>
        <Stack gap="group">
          <Heading level={2}>What is float?</Heading>
          <Step title="Layered">
            <Text>
              Cards sit on the page and overlays above them, each a step lighter or darker, so
              what's above stands out in light and dark alike.
            </Text>
          </Step>
          <Step title="Themed from one colour">
            <Text>
              Every colour is worked out from an accent, and each text colour stays readable on any
              surface: see <Link href="/quick-start/theming">theming</Link>.
            </Text>
          </Step>
          <Step title="Usable by everyone">
            <Text>
              Every component works with a keyboard and a screen reader, names its own controls, and
              follows reduced motion.
            </Text>
          </Step>
          <Step title="Built on Solid and Tailwind">
            <Text>
              Components are Solid 2, styled with Tailwind 4, and compiled from source with your
              app, so you style around them with the classes you already use.
            </Text>
          </Step>
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Add float to a project</Heading>
          <Notice>Float compiles from source, so it needs Vite with Solid 2 and Tailwind 4.</Notice>
          <Step title="Install float">
            <Text>Install float, its peers, and Solar, which is recommended for icons:</Text>
            <Code lang="sh" value={install} lineNumbers={false} />
          </Step>
          <Step title="Add its files">
            <Text>
              Add these files, and <code>"type": "module"</code> to <code>package.json</code>.
              Float's styles replace Tailwind's own import.
            </Text>
            <Frame>
              <For each={Object.entries(files)}>
                {([name, file]) => <Code name={name} lang={file.lang} value={file.code} />}
              </For>
            </Frame>
          </Step>
          <Step title="Start the development server">
            <Text>Run Vite, and open the address it prints:</Text>
            <Code lang="sh" value="pnpm vite" lineNumbers={false} />
          </Step>
        </Stack>
      </section>
    </Stack>
  );
}
