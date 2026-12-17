import { CodeEditor, Comark, type EditorComponents, Notice, RichEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

const components: EditorComponents = {
  callout: {
    label: "Callout",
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
};

export default function RichTextAndItsSource() {
  const [post, setPost] = createSignal(`---
title: Release notes
---

## What's new

Deploys are **twice as fast**.

::callout{tone="warning"}
Node 20 is no longer supported.
::

| Plan | Builds |
| ---- | -----: |
| Free |    500 |
`),
    [filename, setFilename] = createSignal("Write");
  return (
    <CodeEditor
      label="Post"
      files={[
        {
          name: "Write",
          content: () => (
            <RichEditor label="Post" comark={post()} setComark={setPost} components={components} />
          ),
        },
        { name: "post.md" },
        {
          name: "Preview",
          content: () => <Comark value={post()} components={components} />,
        },
      ]}
      filename={filename()}
      setFilename={setFilename}
      lang="md"
      value={post()}
      setValue={setPost}
    />
  );
}
