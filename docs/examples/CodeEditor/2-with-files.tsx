import { CodeEditor } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function WithFiles() {
  const [files, setFiles] = createSignal<Record<string, string>>({
      "index.html": '<link rel="stylesheet" href="style.css">\n<h1>Hello</h1>\n',
      "style.css": "h1 {\n  color: tomato;\n}\n",
    }),
    [filename, setFilename] = createSignal("index.html");
  return (
    <CodeEditor
      label={filename()}
      files={Object.keys(files())}
      filename={filename()}
      setFilename={setFilename}
      lang={filename().split(".").pop()}
      value={files()[filename()]}
      setValue={(value) => setFiles((all) => ({ ...all, [filename()]: value }))}
    />
  );
}
