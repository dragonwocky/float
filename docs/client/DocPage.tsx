import {
  Code,
  Heading,
  KbdGroup,
  Link,
  Notice,
  Stack,
  Table,
  Text,
  Title,
} from "@dragonwocky/float";
import { For, Show } from "solid-js";
import typed, { fields } from "virtual:props";

import { hrefOf } from "./commands";
import { ExampleSection } from "./DocExample";
import { examples, type Doc, type Prop } from "./docs";
import Prose from "./Prose";

// what a component is and how to use it
function Intro(props: { doc: Doc & { name: string } }) {
  return (
    <Stack gap="group">
      <Text tone="muted" size="large">
        <Prose text={props.doc.description} />
      </Text>
      <Show when={props.doc.unstable}>
        {(why) => (
          <Notice tone="warning" title="Unstable">
            <Prose text={`Its API may change in a minor release: ${why()}`} />
          </Notice>
        )}
      </Show>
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

// a type as it's written, each type with a page of its own linked to it, e.g. Crumb in Crumb[]
function TypeOf(props: { type: string }) {
  return (
    <For each={props.type.split(/\b([A-Z]\w*)\b/)}>
      {(part, i) => (i() % 2 && fields[part] ? <Link href={hrefOf(part)}>{part}</Link> : part)}
    </For>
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
            {
              label: "Type",
              class: "font-mono text-fl-muted",
              cell: (row) => <TypeOf type={row.type} />,
            },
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

// its props, or a type's fields, read from its types, its exports, and its shortcuts
function Reference(props: { doc: Doc & { name: string } }) {
  const doc = () => props.doc,
    // a utility, named in lowercase, has exports rather than props
    own = () => (/^[a-z]/.test(doc().name) ? [] : (typed[doc().name] ?? []));
  return (
    <>
      <Show when={own().length}>
        <Rows title="Props" label="Prop" rows={own()} level={2} />
      </Show>
      <Show when={fields[doc().name]}>
        {(rows) => <Rows title="Fields" label="Field" rows={rows()} level={2} />}
      </Show>
      <Show when={doc().exports}>
        {(exports) => <Rows title="Exports" label="Export" rows={exports()} level={2} />}
      </Show>
      <Show when={doc().shortcuts}>
        {(shortcuts) => (
          <section>
            <Stack gap="group">
              <Heading level={2}>Default shortcuts</Heading>
              <Table
                rows={shortcuts()}
                columns={[
                  {
                    label: "Keys",
                    header: true,
                    cell: (shortcut) => <KbdGroup keys={shortcut.keys} run />,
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

// a component's, type's or utility's page: what it is, its examples, then its reference
export default function DocPage(props: { doc: Doc & { name: string } }) {
  const all = () => examples(props.doc.name);
  return (
    <Stack gap="section">
      <Title title={props.doc.name} />
      <Intro doc={props.doc} />
      <Show when={all().length}>
        <section>
          <Stack gap="section">
            <Heading level={2} id="examples">
              Examples
            </Heading>
            <For each={all()}>{(example) => <ExampleSection example={example} />}</For>
          </Stack>
        </section>
      </Show>
      <Reference doc={props.doc} />
    </Stack>
  );
}
