import { Code, Heading, Stack, Text, Title } from "@dragonwocky/sparks";

const css = `@import "@dragonwocky/sparks/index.css";`,
  shell = `import { render } from "@solidjs/web";
import { Item, Page, Route, Shell, Sidebar, Title } from "@dragonwocky/sparks";
import House from "@lucide/solid/icons/house";

render(
  () => (
    <Shell>
      <Sidebar>
        <Item label="Home" href="/">
          <House />
        </Item>
      </Sidebar>
      <Page>
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);`;

export default function GettingStarted() {
  return (
    <div class="max-w-4xl">
      <Title
        title="Getting started"
        description="Components that take content and meaning, not styles, and decide the spacing, type, colour and motion the same way every time, on the browser's own elements."
      />
      <Stack gap="section">
        <section>
          <Heading level={2}>Install</Heading>
          <Stack gap="group">
            <Text>
              sparks is installed from GitHub, and ships its source: your app compiles it, with
              Solid 2, Tailwind 4 and Vite.
            </Text>
            <Code lang="sh" code="pnpm add @dragonwocky/sparks" lineNumbers={false} />
            <Text>Then import its styles in your CSS, in place of Tailwind's own import.</Text>
            <Code lang="css" code={css} lineNumbers={false} />
          </Stack>
        </section>
        <section>
          <Heading level={2}>Use it</Heading>
          <Stack gap="group">
            <Text>
              Import components from sparks. An app's Shell holds a Sidebar and a Page of Routes,
              each of which starts with a Title.
            </Text>
            <Code lang="tsx" code={shell} />
          </Stack>
        </section>
        <section>
          <Heading level={2}>How it works</Heading>
          <Stack gap="group">
            <Text>
              Components take content and meaning, not styles. Spacing comes from Stack, which
              spaces things by how closely they're related; type from Text and Heading; and cards
              from Surface, whose corners nest. Every component takes a <code>class</code> too, as a
              string, array or object, but it's best kept to size and position: styles beyond those
              are what the components keep consistent.
            </Text>
            <Text>
              Any of them can be drawn as a loading skeleton: wrap them in a Skeleton, with stand-in
              content, and each draws its own shape.
            </Text>
            <Text>
              Each component's page says how it looks and behaves, how it's read and used from the
              keyboard, and what it falls back to in browsers without the features it's built on.
              The utilities they're built on, e.g. the router and the colour scheme, are yours to
              use too.
            </Text>
          </Stack>
        </section>
      </Stack>
    </div>
  );
}
