import { Input, TableEditor } from "@dragonwocky/float";
import { createSignal } from "solid-js";

type Variable = { name: string; value: string };

const byName = (a: Variable, b: Variable) => a.name.localeCompare(b.name);

export default function DraftsAndChecks() {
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
      columns={[
        {
          label: "Name",
          sort: byName,
          cell: (variable, set, i) => (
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
          ),
        },
        {
          label: "Value",
          width: "minmax(0, 2fr)",
          cell: (variable, set, i) => (
            <Input
              label={`Value of variable ${i + 1}`}
              hideLabel
              placeholder="Add a value"
              value={variable().value}
              setValue={(value) => set({ ...variable(), value })}
              class="font-mono"
            />
          ),
        },
      ]}
      add="Add variable"
      drafts
      check={(variable, all, i) =>
        all.some((one, at) => at !== i && one.name === variable.name)
          ? "A variable with this name already exists."
          : undefined
      }
      class="max-w-xl"
    />
  );
}
