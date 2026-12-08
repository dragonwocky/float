import { CodeEditor, type Mark } from "@dragonwocky/sparks";
import { createMemo, createSignal } from "solid-js";

// ${NAME} anywhere, inside strings too, coloured as a class name
const variables = (code: string): Mark[] =>
  [...code.matchAll(/\$\{\w+\}/g)].map((match) => ({
    start: match.index,
    end: match.index + match[0].length,
    type: "class",
  }));

export default function MarksAndWarnings() {
  const [config, setConfig] = createSignal(
      ["name: web", "image: nginx:latest", "port: 8080", "host: ${HOST}", ""].join("\n"),
    ),
    warnings = createMemo(() => {
      const at = config().indexOf(":latest");
      return at < 0
        ? []
        : [
            {
              start: at + 1,
              end: at + 7,
              title: "Unpinned image",
              detail: "`latest` changes under you: pin a version, e.g. `nginx:1.27`.",
            },
          ];
    });
  return (
    <CodeEditor
      label="service.yaml"
      filename="service.yaml"
      lang="yaml"
      value={config()}
      setValue={setConfig}
      marks={variables}
      warnings={warnings()}
    />
  );
}
