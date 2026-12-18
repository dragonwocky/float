import { CodeEditor, Editor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function ACodeEditor() {
  const [config, setConfig] = createSignal("port: 8080\nhost: example.com\n");
  return (
    <Editor label="Config">
      <CodeEditor name="config.yaml" lang="yaml" value={config()} setValue={setConfig} />
    </Editor>
  );
}
