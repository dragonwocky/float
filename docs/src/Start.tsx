import Code from "sparks/Code";
import Heading from "sparks/Heading";
import Link from "sparks/Link";
import Stack from "sparks/Stack";
import Text from "sparks/Text";
import Title from "sparks/Title";

const css = `@import "sparks/index.css";`,
  shell = `import { render } from "@solidjs/web";
import Page from "sparks/Page";
import Route from "sparks/Route";
import Sidebar, { SidebarLink } from "sparks/Sidebar";
import Title from "sparks/Title";
import House from "@lucide/solid/icons/house";

render(
  () => (
    <div class="flex w-full h-full bg-sp-canvas text-sp-fg">
      <Sidebar>
        <SidebarLink label="Home" href="/">
          <House />
        </SidebarLink>
      </Sidebar>
      <div class="w-full min-w-0 m-2">
        <Page class="px-4 py-6 sm:px-10 sm:py-8">
          <Route pattern={{ pathname: "/" }}>
            <Title title="Home" />
          </Route>
        </Page>
      </div>
    </div>
  ),
  document.querySelector("#root")!,
);`;

export default function Start() {
  return (
    <Stack gap="section" class="max-w-4xl">
      <div>
        <Title title="Getting started" />
        <Text tone="muted">
          sparks is a design system of Solid and Tailwind components for web apps. Each is built on
          the platform's own element, and enforces the rules that keep an interface consistent, so
          following them takes no effort.
        </Text>
      </div>
      <section>
        <Heading level={2}>Install</Heading>
        <Stack gap="group">
          <Text>
            sparks is installed from GitHub, and ships its source: your app compiles it, with Solid
            2, Tailwind 4 and Vite.
          </Text>
          <Code lang="sh" code="pnpm add github:dragonwocky/sparks#semver:^1.0.0" />
          <Text>Then import its styles in your CSS, in place of Tailwind's own import.</Text>
          <Code lang="css" code={css} />
        </Stack>
      </section>
      <section>
        <Heading level={2}>Use it</Heading>
        <Stack gap="group">
          <Text>
            Import each component from its own path. An app's shell is a Sidebar beside a Page of
            Routes, each of which starts with a Title.
          </Text>
          <Code lang="tsx" code={shell} />
          <Text>
            The <Link href="/examples">examples</Link> are whole pages built this way, to copy into
            your app.
          </Text>
        </Stack>
      </section>
      <section>
        <Heading level={2}>How it works</Heading>
        <Stack gap="group">
          <Text>
            Components take content and meaning, not styles. Spacing comes from Stack, which spaces
            things by how closely they're related; type from Text and Heading; and cards from
            Surface, whose corners nest. Every component takes a <code>class</code> too, as a
            string, array or object, but it's best kept to size and position: styles beyond those
            are what the components keep consistent.
          </Text>
          <Text>
            Any of them can be drawn as a loading skeleton: wrap them in a Skeleton, with stand-in
            content, and each draws its own shape.
          </Text>
          <Text>
            Each component's page says what it enforces, how it works with a keyboard and screen
            reader, and what it falls back to in browsers without the features it's built on.
          </Text>
        </Stack>
      </section>
    </Stack>
  );
}
