import { CodeEditor, Editor, type Mark } from "@dragonwocky/float";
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
      ["name: web", "image: nginx:latest", "port: 80", "host: ${HOST}", ""].join("\n"),
    ),
    // a port below 1024 needs root, so it's an error; latest is allowed, but a warning
    errors = createMemo(() => {
      const port = /^port: (\d+)$/m.exec(config());
      return port && Number(port[1]) < 1024
        ? [
            {
              start: port.index + 6,
              end: port.index + port[0].length,
              title: "Use a port above 1023",
              detail: "Ports below `1024` need root.",
            },
          ]
        : [];
    }),
    warnings = createMemo(() => {
      const at = config().indexOf(":latest");
      return at < 0
        ? []
        : [
            {
              start: at + 1,
              end: at + 7,
              title: "Pin the image",
              detail: "`latest` changes under you: pin a version, e.g. `nginx:1.27`.",
            },
          ];
    });
  return (
    <Editor label="service.yaml" hideLabel>
      <CodeEditor
        name="service.yaml"
        lang="yaml"
        value={config()}
        setValue={setConfig}
        marks={variables}
        errors={errors()}
        warnings={warnings()}
      />
    </Editor>
  );
}
