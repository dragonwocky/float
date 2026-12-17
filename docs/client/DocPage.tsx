import { Code, Heading, Section, Shortcut, Stack, Table, Text, Title } from "@dragonwocky/float";
import { For, Show } from "solid-js";

import { slug } from "./commands";
import Example from "./DocExample";
import { examples, type Doc, type Docs, type Example as ExampleType } from "./docs";
import Prose from "./Prose";

// what a component is and how to use it, then its examples, if given, and its props
// level: its headings', under the page's title, or a part's section
function DocBody(props: { doc: Doc & { name: string }; examples: ExampleType[]; level: 2 | 3 }) {
  const doc = () => props.doc,
    utility = () => props.doc.group === "Utilities";
  return (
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
      <Examples examples={props.examples} level={props.level} />
      <Show when={doc().props.length}>
        <section>
          <Stack gap="group">
            <Heading level={props.level}>{utility() ? "Exports" : "Props"}</Heading>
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
              <Heading level={props.level}>Default shortcuts</Heading>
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
  );
}

function Examples(props: { examples: ExampleType[]; level: 2 | 3 }) {
  return (
    <For each={props.examples}>
      {(example) => (
        <section>
          <Stack gap="group">
            <Heading level={props.level}>{example.title}</Heading>
            <Example example={example} />
          </Stack>
        </section>
      )}
    </For>
  );
}

// a component's page: it and its parts, each with its own examples, or all of their examples after
// them, when not every part has some of its own
export default function DocPage(props: { docs: Docs }) {
  const own = (doc: Doc & { name: string }) => examples(doc.name),
    tied = () => props.docs.every((doc) => own(doc).length),
    alone = () => props.docs.length === 1;
  return (
    <Stack gap="section">
      <Title title={props.docs[0].name} />
      <Show
        when={!alone()}
        fallback={<DocBody doc={props.docs[0]} examples={own(props.docs[0])} level={2} />}
      >
        {/* twice a section's gap, so the components stand apart more than their examples */}
        <Stack gap="section" class="gap-y-20">
          <For each={props.docs}>
            {(doc) => (
              <Section title={doc.name} id={slug(doc.name)} natural>
                <DocBody doc={doc} examples={tied() ? own(doc) : []} level={3} />
              </Section>
            )}
          </For>
          <Show when={!tied()}>
            <Section title="Examples" id="examples" natural>
              <Stack gap="section">
                <Examples examples={props.docs.flatMap(own)} level={3} />
              </Stack>
            </Section>
          </Show>
        </Stack>
      </Show>
    </Stack>
  );
}
