import { Button, Icon, Input, TableEditor } from "@dragonwocky/float";
import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { createSignal } from "solid-js";

type Variable = { name: string; value: string };

const byName = (a: Variable, b: Variable) => a.name.localeCompare(b.name),
  // a name that's taken is refused by the field that has it, as any other check is
  taken = (all: Variable[], name: string, self?: Variable) =>
    all.some((one) => one !== self && one.name === name)
      ? "A variable with this name already exists."
      : undefined;

export default function AddingWithAForm() {
  const [variables, setVariables] = createSignal<Variable[]>([
      { name: "API_URL", value: "https://api.example.com" },
      { name: "LOG_LEVEL", value: "info" },
    ]),
    [adding, setAdding] = createSignal<Variable>({ name: "", value: "" });
  return (
    <TableEditor
      label="Variables"
      rows={variables()}
      setRows={setVariables}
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
              validate={(name) => taken(variables(), name, variable())}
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
              value={variable().value}
              setValue={(value) => set({ ...variable(), value })}
              class="font-mono"
            />
          ),
        },
      ]}
      rowActions={(variable, i) => (
        <Button
          size="small"
          variant="danger"
          label={`Remove variable ${i + 1}`}
          onClick={() => setVariables(variables().filter((one) => one !== variable()))}
        >
          <Icon>
            <TrashBinMinimalisticIcon />
          </Icon>
        </Button>
      )}
      // a field for each column; enter in either, or its button, adds it, once they're valid
      form={
        <>
          <Input
            label="Name of new variable"
            hideLabel
            required
            pattern="[A-Za-z_][A-Za-z0-9_]*"
            validate={(name) => taken(variables(), name)}
            placeholder="Add a name"
            value={adding().name}
            setValue={(name) => setAdding({ ...adding(), name })}
            class="font-mono"
          />
          <Input
            label="Value of new variable"
            hideLabel
            placeholder="Add a value"
            value={adding().value}
            setValue={(value) => setAdding({ ...adding(), value })}
            class="font-mono"
          />
        </>
      }
      formActions={
        <Button size="small" type="submit" label="Add variable">
          <Icon>
            <AddIcon />
          </Icon>
        </Button>
      }
      submit={() => {
        setVariables([...variables(), adding()]);
        setAdding({ name: "", value: "" });
      }}
      class="max-w-xl"
    />
  );
}
