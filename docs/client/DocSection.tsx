import {
  Bullets,
  Code,
  Shortcut,
  Heading,
  Parameters,
  Stack,
  Table,
  Title,
} from "@dragonwocky/float";
import { For, Show, useContext } from "solid-js";

import { slug } from "./commands";
import Example from "./DocExample";
import { docs, examples, type Doc } from "./docs";
import NotFound from "./NotFound";
import Prose from "./Prose";

const bullets = (items: string[]) => items.map((item) => <Prose text={item} />);

// a component's page, under its group's
export default function ComponentPage(props: { group: Doc["group"] }) {
  const params = useContext(Parameters),
    doc = () => docs.find((doc) => doc.group === props.group && doc.name === params?.()?.name),
    utility = () => props.group === "Utilities";
  return (
    <Show when={doc()} fallback={<NotFound />}>
      {(doc) => (
        <Stack gap="section" class="max-w-4xl">
          <Stack gap="group">
            <Title
              title={doc().name}
              parents={[{ label: doc().group, href: `/${slug(doc().group)}` }]}
              description={<Prose text={doc().description} />}
            />
            <Code
              code={doc().imports ?? `import { ${doc().name} } from "@dragonwocky/float";`}
              lang="ts"
              lineNumbers={false}
            />
          </Stack>
          <For each={examples(doc().name)}>
            {(example) => (
              <section>
                <Stack>
                  <Heading level={2}>{example.title}</Heading>
                  <Example example={example} />
                </Stack>
              </section>
            )}
          </For>
          <Show when={doc().shortcuts}>
            {(shortcuts) => (
              <section>
                <Stack>
                  <Heading level={2}>Default shortcuts</Heading>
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
          <Show when={doc().props.length}>
            <section>
              <Stack>
                <Heading level={2}>{utility() ? "Exports" : "Props"}</Heading>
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
          <Show when={doc().dos || doc().donts}>
            <section>
              {/* Do and Don't only label two lists; one alone is just the section's */}
              <Show
                when={doc().dos && doc().donts}
                fallback={
                  <>
                    <Heading level={2}>Usage</Heading>
                    <Bullets>{bullets(doc().dos ?? doc().donts!)}</Bullets>
                  </>
                }
              >
                <Stack gap="group">
                  <Heading level={2}>Usage</Heading>
                  <div>
                    <Heading level={3}>Do</Heading>
                    <Bullets>{bullets(doc().dos!)}</Bullets>
                  </div>
                  <div>
                    <Heading level={3}>Don't</Heading>
                    <Bullets>{bullets(doc().donts!)}</Bullets>
                  </div>
                </Stack>
              </Show>
            </section>
          </Show>
          <Show when={doc().design}>
            {(design) => (
              <section>
                <Heading level={2}>Design</Heading>
                <Bullets>{bullets(design())}</Bullets>
              </section>
            )}
          </Show>
          <Show when={doc().semantics}>
            {(semantics) => (
              <section>
                <Heading level={2}>Semantics</Heading>
                <Bullets>{bullets(semantics())}</Bullets>
              </section>
            )}
          </Show>
        </Stack>
      )}
    </Show>
  );
}
