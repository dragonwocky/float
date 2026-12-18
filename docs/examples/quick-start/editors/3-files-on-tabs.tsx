import { CodeEditor, Editor } from "@dragonwocky/float";
import { Palette2Icon } from "@solar-icons/solid-v2/bold/palette-2";
import { createSignal } from "solid-js";

export default function FilesOnTabs() {
  const [html, setHtml] = createSignal(
      '<link rel="stylesheet" href="style.css">\n<h1>Hello</h1>\n',
    ),
    [css, setCss] = createSignal("h1 {\n  color: tomato;\n}\n");
  return (
    <Editor label="Page">
      <CodeEditor
        name="index.html"
        icon={<img src="/client/float.svg" alt="" />}
        lang="html"
        value={html()}
        setValue={setHtml}
      />
      <CodeEditor
        name="style.css"
        icon={<Palette2Icon />}
        lang="css"
        value={css()}
        setValue={setCss}
      />
    </Editor>
  );
}
