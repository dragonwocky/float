import { Code, type Mark } from "@dragonwocky/sparks";

const service = "image: nginx:latest\nenvironment:\n  HOST: ${HOST}  \n";

// ${NAME} anywhere, inside strings too, coloured as a class name
const variables = (code: string): Mark[] =>
  [...code.matchAll(/\$\{\w+\}/g)].map((match) => ({
    start: match.index,
    end: match.index + match[0].length,
    type: "class",
  }));

export default function MarksWarningsAndSpaces() {
  const at = service.indexOf("latest");
  return (
    <Code
      lang="yaml"
      code={service}
      marks={variables}
      warnings={[
        {
          start: at,
          end: at + 6,
          title: "Unpinned image",
          detail: "`latest` changes under you: pin a version, e.g. `nginx:1.27`.",
        },
      ]}
      // the indentation, and the spaces trailing HOST
      renderSpaces
    />
  );
}
