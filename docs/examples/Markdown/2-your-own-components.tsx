import { Badge, Markdown, type EditorComponents, Notice } from "@dragonwocky/float";

const components: EditorComponents = {
  callout: {
    label: "Callout",
    kind: "container",
    props: { tone: { type: "text", label: "Tone" } },
    component: (props) => <Notice tone={props.tone}>{props.children}</Notice>,
  },
  status: {
    label: "Status",
    kind: "inline",
    props: { name: { type: "text", label: "Name" } },
    component: (props) => <Badge>{props.name}</Badge>,
  },
};

const text = `The importer is :status{name="Beta"} for now.

::callout{tone="info"}
Export a copy of your data **before** you start.
::`;

export default function YourOwnComponents() {
  return <Markdown value={text} components={components} />;
}
