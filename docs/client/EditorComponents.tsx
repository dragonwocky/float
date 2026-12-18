import { Code, Heading, Stack, Text } from "@dragonwocky/float";
import { For } from "solid-js";

import DocExample from "./DocExample";
import { Rows } from "./DocPage";
import { examples, type Prop } from "./docs";
import Prose from "./Prose";

const defined = `import { type EditorComponents, Badge, Notice } from "@dragonwocky/float";
import { InfoCircleIcon } from "@solar-icons/solid-v2/bold/info-circle";

const components: EditorComponents = {
  callout: {
    label: "Callout",
    description: "A note set apart from the text.",
    icon: () => <InfoCircleIcon />,
    kind: "container",
    props: {
      tone: {
        label: "Tone",
        default: "info",
        options: [
          { value: "info", label: "Info" },
          { value: "warning", label: "Warning" },
        ],
      },
    },
    component: (props) => <Notice tone={props.tone}>{props.children}</Notice>,
  },
  mergeField: {
    label: "Merge field",
    kind: "inline",
    props: { field: { label: "Field", hint: "A contact's, e.g. name." } },
    component: (props) => <Badge>{props.field}</Badge>,
  },
};`;

const kinds: { kind: string; text: string; written: string }[] = [
  {
    kind: "container",
    text: "A block with children, edited in place, e.g. a callout. `component` is given them as `children`.",
    written: `::callout{tone="warning"}\nUpdate your config first.\n::`,
  },
  {
    kind: "block",
    text: "A block of its own, with no children, e.g. a chart. A number or `true` is written with a colon, as Comark reads it.",
    written: `::chart{src="sales.csv" :height='240'}\n::`,
  },
  {
    kind: "inline",
    text: "In a line of text, e.g. a merge field.",
    written: `Hi :merge-field{field="name"}, the next release is out on Monday.`,
  },
];

const component: Prop[] = [
  {
    name: "label",
    type: "string",
    description: "Its name in the Insert and slash menus, and in the dialog that edits it.",
  },
  {
    name: "description",
    type: "string",
    default: "undefined",
    description: "Under its label in those menus.",
  },
  {
    name: "icon",
    type: "() => JSX.Element",
    default: "a widget",
    description: "Beside its label in those menus, e.g. `() => <InfoCircleIcon />`.",
  },
  {
    name: "kind",
    type: '"container" | "block" | "inline"',
    description: "Whether it holds blocks, is a block, or sits in a line.",
  },
  {
    name: "props",
    type: "Record<string, EditorProp>",
    default: "{}",
    description:
      "Its settings, each a field in the dialog that edits it. Without any, it has no dialog.",
  },
  {
    name: "component",
    type: "Component",
    description: "Draws it, given its props, and its `children` if it's a container.",
  },
];

const prop: Prop[] = [
  { name: "label", type: "string", description: "Its field's label." },
  { name: "hint", type: "string", default: "undefined", description: "Under its field." },
  {
    name: "optional",
    type: "boolean",
    default: "false",
    description: "Whether it can be left empty, as `null`.",
  },
  {
    name: "type",
    type: '"string" | "number" | "boolean"',
    default: '"string"',
    description: "What it holds: a boolean's field is a Switch.",
  },
  {
    name: "options",
    type: "{ value: string; label: string }[]",
    default: "undefined",
    description: "A string's choices, chosen in a Select.",
  },
  {
    name: "default",
    type: "string | number | boolean",
    default: "undefined",
    description: "What it's given when it's put in.",
  },
];

// your own components in a RichEditor, and in what reads and draws its text
export default function EditorComponents() {
  const example = () => examples("EditorComponents")[0];
  return (
    <Stack gap="section">
      <Text>
        <Prose text="A RichEditor holds your own components beside its text, e.g. a callout or a merge field. Each is named in its `components`, and drawn by one of your own, so it looks as it will where the text's shown." />
      </Text>
      <section>
        <Stack gap="group">
          <Heading level={2}>Describing one</Heading>
          <Text>
            <Prose text="Give `components` an object of them, by the name each is written with. Keep it outside a component, as it's read once." />
          </Text>
          <Code value={defined} lang="tsx" />
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Its kind</Heading>
          <Text>
            <Prose text="It's written in Comark by its name, with its props in braces." />
          </Text>
          <For each={kinds}>
            {(kind) => (
              <Stack gap="related">
                <Heading level={3}>
                  <code>{kind.kind}</code>
                </Heading>
                <Text>
                  <Prose text={kind.text} />
                </Text>
                <Code value={kind.written} lang="md" />
              </Stack>
            )}
          </For>
        </Stack>
      </section>
      <Rows title="Each component" label="Field" rows={component} level={2} />
      <Rows title="Each prop" label="Field" rows={prop} level={2} />
      <section>
        <Stack gap="group">
          <Heading level={2}>Editing one</Heading>
          <Text>
            <Prose text="It's put in from the Insert or slash menu. One with props asks for them as it's put in. With the caret in it, or it selected, it has buttons below it to edit its props or remove it; double-click it, or press Enter on it, to edit them too." />
          </Text>
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Reading and drawing its text</Heading>
          <Text>
            <Prose text="Give the same `components` to `fromComark`, to read text into JSON, and to Markdown, to draw it as it's drawn in the editor. A component that isn't in them is kept as it's written: in a RichEditor, as a Comark line, and in Markdown, as what's inside it." />
          </Text>
        </Stack>
      </section>
      {(() => {
        const found = example();
        return found && <DocExample example={found} />;
      })()}
    </Stack>
  );
}
