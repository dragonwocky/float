import {
  CodeEditor,
  Markdown,
  Editor,
  type EditorComponents,
  Notice,
  RichEditor,
  View,
} from "@dragonwocky/float";
import { createSignal } from "solid-js";

const components: EditorComponents = {
  callout: {
    label: "Callout",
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
};

export default function ARichEditorWithAPreviewAndItsSource() {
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
      <View name="Preview">
        <Markdown value={post()} components={components} />
      </View>
      <CodeEditor name="post.md" lang="md" value={post()} setValue={setPost} />
    </Editor>
  );
}
