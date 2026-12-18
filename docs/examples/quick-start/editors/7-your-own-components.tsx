import {
  Badge,
  Code,
  type EditorComponents,
  Editor,
  Notice,
  RichEditor,
  type RichText,
  Segmented,
  Stack,
  toComark,
} from "@dragonwocky/float";
import { InfoCircleIcon } from "@solar-icons/solid-v2/bold/info-circle";
import { UserIcon } from "@solar-icons/solid-v2/bold/user";
import { createSignal } from "solid-js";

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
    description: "A contact's details, filled in as it's sent.",
    icon: () => <UserIcon />,
    kind: "inline",
    props: {
      field: { type: "text", label: "Field", hint: "A contact's, e.g. name." },
      fallback: { type: "text", label: "If it's empty", optional: true },
    },
    component: (props) => <Badge>{props.field}</Badge>,
  },
};

const text = (value: string) => ({ type: "text", text: value });

export default function YourOwnComponents() {
  const [body, setBody] = createSignal<RichText>({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            text("Hi "),
            { type: "mergeField", attrs: { field: "name", fallback: "there" } },
            text(", the next release is out on Monday."),
          ],
        },
        {
          type: "callout",
          attrs: { tone: "warning" },
          content: [{ type: "paragraph", content: [text("Update your config first.")] }],
        },
      ],
    }),
    [format, setFormat] = createSignal("comark");
  return (
    <Stack gap="group">
      <Editor label="Email">
        <RichEditor json={body()} setJson={setBody} components={components} />
      </Editor>
      <Segmented
        label="Output"
        value={format()}
        setValue={setFormat}
        options={[
          { value: "comark", label: "Comark" },
          { value: "json", label: "JSON" },
        ]}
      />
      <Code
        lang={format() === "json" ? "json" : "md"}
        value={format() === "json" ? JSON.stringify(body(), null, 2) : toComark(body())}
      />
    </Stack>
  );
}
