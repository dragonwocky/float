import { createSignal } from "solid-js";
import Input from "sparks/Input";
import TableEditor from "sparks/TableEditor";

type Variable = { name: string; value: string };

const byName = (a: Variable, b: Variable) => a.name.localeCompare(b.name);

export default function Variables() {
  const [variables, setVariables] = createSignal<Variable[]>([
    { name: "API_URL", value: "https://api.example.com" },
    { name: "LOG_LEVEL", value: "info" },
  ]);
  return (
    <TableEditor
      label="Variables"
      rows={variables()}
      setRows={setVariables}
      blank={() => ({ name: "", value: "" })}
      columns="minmax(0, 1fr) minmax(0, 2fr)"
      headings={[{ label: "Name", sort: byName }, "Value"]}
      add="Add variable"
      drafts
      check={(variable, all, i) =>
        all.some((one, at) => at !== i && one.name === variable.name)
          ? "A variable with this name already exists."
          : undefined
      }
      class="max-w-xl"
    >
      {(variable, set, i) => (
        <>
          <Input
            label={`Name of variable ${i + 1}`}
            hideLabel
            required
            pattern="[A-Za-z_][A-Za-z0-9_]*"
            placeholder="Add a name"
            value={variable().name}
            setValue={(name) => set({ ...variable(), name })}
            class="font-mono"
          />
          <Input
            label={`Value of variable ${i + 1}`}
            hideLabel
            placeholder="Add a value"
            value={variable().value}
            setValue={(value) => set({ ...variable(), value })}
            class="font-mono"
          />
        </>
      )}
    </TableEditor>
  );
}
