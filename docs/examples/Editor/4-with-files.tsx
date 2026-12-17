import { Editor } from "@dragonwocky/float";
import { PaletteIcon } from "@solar-icons/solid-v2/bold/palette";
import { createSignal } from "solid-js";

export default function WithFiles() {
  const [files, setFiles] = createSignal<Record<string, string>>({
      "index.html": '<link rel="stylesheet" href="style.css">\n<h1>Hello</h1>\n',
      "style.css": "h1 {\n  color: tomato;\n}\n",
    }),
    [filename, setFilename] = createSignal("index.html");
  return (
    <Editor
      label={filename()}
      hideLabel
      files={[
        { name: "index.html", icon: <img src="/client/float.svg" alt="" /> },
        { name: "style.css", icon: <PaletteIcon /> },
      ]}
      filename={filename()}
      setFilename={setFilename}
      lang={filename().split(".").pop()}
      value={files()[filename()]}
      setValue={(value) => setFiles((all) => ({ ...all, [filename()]: value }))}
    />
  );
}
