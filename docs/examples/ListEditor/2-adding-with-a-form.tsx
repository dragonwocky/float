import { Button, Icon, Input, ListEditor, ListRow } from "@dragonwocky/float";
import { AddIcon } from "@solar-icons/solid-v2/bold/add";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";
import { createSignal } from "solid-js";

// steps in the order they're done, added from the last row: its field, and its button in line
// with the rows'
export default function AddingWithAForm() {
  const [steps, setSteps] = createSignal(["Write the draft", "Send it for review"]),
    [step, setStep] = createSignal("");
  return (
    <ListEditor
      label="Steps"
      items={steps()}
      setItems={setSteps}
      empty="No steps yet."
      form={
        <Input
          label="New step"
          hideLabel
          required
          placeholder="Add a step"
          value={step()}
          setValue={setStep}
        />
      }
      formActions={
        <Button size="small" type="submit" label="Add step">
          <Icon>
            <AddIcon />
          </Icon>
        </Button>
      }
      submit={() => {
        setSteps([...steps(), step()]);
        setStep("");
      }}
      class="max-w-md"
    >
      {(text, at) => (
        <ListRow
          meta={
            <Button
              size="small"
              variant="danger"
              label={`Remove step ${at() + 1}`}
              onClick={() => setSteps(steps().filter((_, i) => i !== at()))}
            >
              <Icon>
                <TrashBinMinimalisticIcon />
              </Icon>
            </Button>
          }
        >
          {text()}
        </ListRow>
      )}
    </ListEditor>
  );
}
