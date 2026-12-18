import { Code, Heading, Shortcut, Stack, Table, Text, Title } from "@dragonwocky/float";
import { For, Show } from "solid-js";
import typed from "virtual:props";

import { slug } from "./commands";
import Example from "./DocExample";
import { examples, type Doc, type Docs, type Prop } from "./docs";
import Prose from "./Prose";

// what a component is and how to use it
function Intro(props: { doc: Doc & { name: string } }) {
  return (
    <Stack gap="group">
      <Text tone="muted" size="large">
        <Prose text={props.doc.description} />
      </Text>
      {/* a paragraph each, split at blank lines */}
      <For each={props.doc.summary?.split("\n\n") ?? []}>
        {(paragraph) => (
          <Text>
            <Prose text={paragraph} />
          </Text>
        )}
      </For>
      <Code
        value={props.doc.imports ?? `import { ${props.doc.name} } from "@dragonwocky/float";`}
        lang="ts"
        lineNumbers={false}
      />
    </Stack>
  );
}

// a table of props or exports, each with its type, default and what it's for
export function Rows(props: { title: string; label: string; rows: Prop[]; level: 2 | 3 }) {
  return (
    <section>
      <Stack gap="group">
        <Heading level={props.level}>{props.title}</Heading>
        <Table
          rows={props.rows}
          columns={[
            { label: props.label, header: true, class: "font-mono", cell: (row) => row.name },
            { label: "Type", class: "font-mono text-fl-muted", cell: (row) => row.type },
            {
              label: "Default",
              class: "font-mono text-fl-muted",
              cell: (row) => row.default ?? "—",
            },
            { label: "Description", cell: (row) => <Prose text={row.description} /> },
          ]}
        />
      </Stack>
    </section>
  );
}

// its props, read from its types, its exports, and its shortcuts; level: their headings', under the
// page's title, or a part's heading
function Reference(props: { doc: Doc & { name: string }; level: 2 | 3 }) {
  const doc = () => props.doc,
    own = () => (doc().group === "Utilities" ? [] : (typed[doc().name] ?? []));
  return (
    <>
      <Show when={own().length}>
        <Rows title="Props" label="Prop" rows={own()} level={props.level} />
      </Show>
      <Show when={doc().exports}>
        {(exports) => <Rows title="Exports" label="Export" rows={exports()} level={props.level} />}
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
    </>
  );
}

// a component's page, laid out alike whether it has parts or not: what it is, every example, then
// its props, and each part's, under the part's name
export default function DocPage(props: { docs: Docs }) {
  const main = () => props.docs[0],
    all = () => props.docs.flatMap((doc) => examples(doc.name)),
    alone = () => props.docs.length === 1;
  return (
    <Stack gap="section">
      <Title title={main().name} />
      <Intro doc={main()} />
      <Show when={all().length}>
        <section>
          <Stack gap="section">
            <Heading level={2} id="examples">
              Examples
            </Heading>
            <For each={all()}>
              {(example) => (
                <section>
                  <Stack gap="group">
                    <Heading level={3}>{example.title}</Heading>
                    <Example example={example} />
                  </Stack>
                </section>
              )}
            </For>
          </Stack>
        </section>
      </Show>
      <Show when={!alone()} fallback={<Reference doc={main()} level={2} />}>
        <For each={props.docs}>
          {(doc, i) => (
            <section>
              <Stack gap="section">
                <Heading level={2} id={slug(doc.name)}>
                  {doc.name}
                </Heading>
                <Show when={i() > 0}>
                  <Intro doc={doc} />
                </Show>
                <Reference doc={doc} level={3} />
              </Stack>
            </section>
          )}
        </For>
      </Show>
    </Stack>
  );
}
