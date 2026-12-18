import { Code, Heading, Stack, Text } from "@dragonwocky/float";
import type { JSX } from "@solidjs/web";
import { For } from "solid-js";

import Example, { ExampleSection } from "../DocExample";
import { examples } from "../docs";
import Prose from "../Prose";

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
        type: "choice",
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
    props: { field: { type: "text", label: "Field", hint: "A contact's, e.g. name." } },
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

const shown = examples("quick-start/editors");

// one of the guide's examples, by its title
const find = (title: string) => {
  const example = shown.find((one) => one.title === title);
  if (!example) throw new Error(`No editors example titled ${title}`);
  return example;
};

function Shown(props: { title: string; untitled?: boolean }) {
  return <ExampleSection example={find(props.title)} untitled={props.untitled} />;
}

// a paragraph each, split at blank lines
function Paragraphs(props: { text: string }) {
  return (
    <For each={props.text.split("\n\n")}>
      {(paragraph) => (
        <Text>
          <Prose text={paragraph} />
        </Text>
      )}
    </For>
  );
}

// a section: its heading, its text, then what's in it
function Part(props: { title: string; id?: string; text: string; children?: JSX.Element }) {
  return (
    <section>
      <Stack gap="section">
        <Stack gap="group">
          <Heading level={2} id={props.id}>
            {props.title}
          </Heading>
          <Paragraphs text={props.text} />
        </Stack>
        {props.children}
      </Stack>
    </section>
  );
}

// a part of a section, under its own heading
function Step(props: { title: string; text: string; children?: JSX.Element }) {
  return (
    <Stack gap="group">
      <Stack>
        <Heading level={3}>{props.title}</Heading>
        <Paragraphs text={props.text} />
      </Stack>
      {props.children}
    </Stack>
  );
}

// a demo of both editors, then code and its variants, formatted text and its, then your own
// components
export default function Editors() {
  return (
    <Stack gap="section">
      <Stack gap="group">
        <Text>
          <Prose text="Float gives you editors for what people write: code, and formatted text. An [Editor](/reference/editor) is the field around a [CodeEditor](/reference/codeeditor) or a [RichEditor](/reference/richeditor), or several on a tab each, e.g. a post written as formatted text, previewed with [Markdown](/reference/markdown), and edited as its source." />
        </Text>
        <Example example={find("A rich editor with a preview and its source")} />
      </Stack>
      <Part
        title="Code"
        text="A [CodeEditor](/reference/codeeditor) edits code, highlighted as it's typed, in an Editor with its label. Give it a `lang`, and a `name` for its tab."
      >
        <Shown title="A code editor" />
        <Step
          title="Files on tabs"
          text="Put a CodeEditor in the Editor for each file, each with its own `value` and `lang`. Keep which is shown with the Editor's `tab` and `setTab`."
        >
          <Shown title="Files on tabs" untitled />
        </Step>
        <Step
          title="Merges"
          text="Given the current version as `merge`, a CodeEditor shows each change in `value` to keep or drop, and its value is given once all are. [diff](/utilities/diff) reads a diff, e.g. git's, as its two versions, and [splitMerge](/utilities/splitmerge) a file with conflict markers."
        >
          <Shown title="A merge in code" untitled />
        </Step>
      </Part>
      <Part
        title="Formatted text"
        text="A [RichEditor](/reference/richeditor) edits formatted text, with a toolbar, a menu after `/`, and Markdown as it's typed, e.g. `## ` for a heading."
      >
        <Shown title="A rich editor" />
        <Step
          title="Merges"
          text="It takes `merge` too: each change is resolved in its source, then it's formatted again."
        >
          <Shown title="A merge in formatted text" untitled />
        </Step>
        <Step
          title="Comark"
          text="Its value is Comark, Markdown with components. Write its JSON as Comark with [comark](/utilities/comark), read Comark as JSON with [fromComark](/utilities/fromcomark), and draw it with [Markdown](/reference/markdown)."
        />
      </Part>
      <Part
        title="Your own components"
        id="components"
        text="A RichEditor holds your own components beside its text, e.g. a callout or a merge field, each drawn by a component of yours, so it looks as it will where the text's shown. Give `components` an object of [EditorComponents](/reference/editorcomponent), by the name each is written with, with its settings as a [schema](/utilities/schema)'s fields. Keep it outside a component, as it's read once."
      >
        <Code value={defined} lang="tsx" />
        <Step
          title="Kinds"
          text="Each is written in Comark by its name, with its props in braces. Give the same `components` to Markdown, and comark and fromComark: one that isn't in them is kept as it's written."
        >
          <For each={kinds}>
            {(kind) => (
              <Stack gap="related">
                <Text>
                  <Prose text={`\`${kind.kind}\`: ${kind.text}`} />
                </Text>
                <Code value={kind.written} lang="md" />
              </Stack>
            )}
          </For>
        </Step>
        <Step
          title="Editing one"
          text="It's put in from the Insert or slash menu, asking for its props as it is. With the caret in it, or it selected, it has buttons below it to edit its props or remove it; double-click it, or press Enter on it, to edit them too."
        >
          <Shown title="Your own components" untitled />
        </Step>
      </Part>
    </Stack>
  );
}
