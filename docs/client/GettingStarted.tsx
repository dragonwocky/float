import { Code, Heading, Stack, Text } from "@dragonwocky/float";
import { createSignal } from "solid-js";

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

export default function GettingStarted() {
  const [filename, setFilename] = createSignal("vite.config.ts");
  return (
    <Stack gap="section">
      <section>
        <Stack gap="group">
          <Heading level={2}>Install</Heading>
          <Stack gap="group">
            <Text>
              Vite with Solid 2 and Tailwind 4 compiles float from source. Solar is recommended for
              icons.
            </Text>
            <Code lang="sh" value={install} lineNumbers={false} />
          </Stack>
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Set up</Heading>
          <Stack gap="group">
            <Text>
              Add these files, and <code>"type": "module"</code> to <code>package.json</code>. Its
              styles replace Tailwind's own import. Then run <code>pnpm vite</code>.
            </Text>
            <Code
              files={Object.keys(files).map((name) => ({ name }))}
              filename={filename()}
              setFilename={setFilename}
              lang={files[filename()].lang}
              value={files[filename()].code}
            />
          </Stack>
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Build with it</Heading>
          <Text>
            Space with Stack, set type with Text and Heading, and group with Surface. Keep{" "}
            <code>class</code> to size and position. Wrap anything in a Skeleton to show it loading.
          </Text>
        </Stack>
      </section>
    </Stack>
  );
}
