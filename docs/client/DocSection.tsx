import { Code, Heading, Section, Shortcut, Stack, Table, Text } from "@dragonwocky/float";
import { For, Show } from "solid-js";

import { slug } from "./commands";
import Example from "./DocExample";
import { examples, type Doc } from "./docs";
import Prose from "./Prose";

// a component's section of the page
export default function DocSection(props: { doc: Doc & { name: string } }) {
  const doc = () => props.doc,
    utility = () => props.doc.group === "Utilities";
  return (
    // drawn only near the screen, so a change to the root's colours restyles a few sections, not
    // the whole page; sized as last drawn, so scrolling doesn't jump
    <Section
      title={doc().name}
      id={slug(doc().name)}
      natural
      class="[content-visibility:auto] [contain-intrinsic-size:auto_800px]"
    >
      <Stack gap="section">
        <Stack gap="group">
          <Text tone="muted" size="large">
            <Prose text={doc().description} />
          </Text>
          <Show when={doc().summary}>
            {(summary) => (
              <Text>
                <Prose text={summary()} />
              </Text>
            )}
          </Show>
          <Code
            value={doc().imports ?? `import { ${doc().name} } from "@dragonwocky/float";`}
            lang="ts"
            lineNumbers={false}
          />
        </Stack>
        <For each={examples(doc().name)}>
          {(example) => (
            <section>
              <Stack gap="group">
                <Heading level={3}>{example.title}</Heading>
                <Example example={example} />
              </Stack>
            </section>
          )}
        </For>
        <Show when={doc().props.length}>
          <section>
            <Stack gap="group">
              <Heading level={3}>{utility() ? "Exports" : "Props"}</Heading>
              <Table
                rows={doc().props}
                columns={[
                  {
                    label: utility() ? "Export" : "Prop",
                    header: true,
                    class: "font-mono",
                    cell: (prop) => prop.name,
                  },
                  { label: "Type", class: "font-mono text-fl-muted", cell: (prop) => prop.type },
                  {
                    label: "Default",
                    class: "font-mono text-fl-muted",
                    cell: (prop) => prop.default ?? "—",
                  },
                  { label: "Description", cell: (prop) => <Prose text={prop.description} /> },
                ]}
              />
            </Stack>
          </section>
        </Show>
        <Show when={doc().shortcuts}>
          {(shortcuts) => (
            <section>
              <Stack gap="group">
                <Heading level={3}>Default shortcuts</Heading>
                <Table
                  rows={shortcuts()}
                  columns={[
                    {
                      label: "Keys",
                      header: true,
                      cell: (shortcut) => <Shortcut keys={shortcut.keys} />,
                    },
                    { label: "Does", cell: (shortcut) => shortcut.does },
                  ]}
                />
              </Stack>
            </section>
          )}
        </Show>
      </Stack>
    </Section>
  );
}
