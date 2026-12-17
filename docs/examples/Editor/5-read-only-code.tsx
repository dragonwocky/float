import { Code, CodeEditor, Editor, EditorView } from "@dragonwocky/float";
import { createMemo, createSignal } from "solid-js";

export default function ReadOnlyCode() {
  const [vars, setVars] = createSignal("HOST=example.com\nPORT=8080\n"),
    // what's written, as the app's given it
    json = createMemo(() => {
      const pairs = [...vars().matchAll(/^(\w+)=(.*)$/gm)].map(([, name, value]) => [name, value]);
      return JSON.stringify(Object.fromEntries(pairs), null, 2);
    });
  return (
    <Editor label="Variables" hint="One to a line, as NAME=value.">
      <CodeEditor name="vars.env" value={vars()} setValue={setVars} />
      <EditorView name="vars.json">
        <Code lang="json" value={json()} />
      </EditorView>
    </Editor>
  );
}
