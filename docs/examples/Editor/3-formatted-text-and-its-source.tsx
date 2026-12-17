import {
  CodeEditor,
  Comark,
  Editor,
  type EditorComponents,
  EditorView,
  Notice,
  RichEditor,
} from "@dragonwocky/float";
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

export default function FormattedTextAndItsSource() {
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
`);
  return (
    <Editor label="Post">
      {/* one text, edited either way */}
      <RichEditor name="Write" value={post()} setValue={setPost} components={components} />
      <CodeEditor name="post.md" lang="md" value={post()} setValue={setPost} />
      <EditorView name="Preview">
        <Comark value={post()} components={components} />
      </EditorView>
    </Editor>
  );
}
