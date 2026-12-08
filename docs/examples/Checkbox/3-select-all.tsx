import { Checkbox, Stack } from "@dragonwocky/sparks";
import { createSignal, For } from "solid-js";

const files = ["report.pdf", "budget.xlsx", "notes.md"];

// half-ticked while only some are picked
export default function SelectAll() {
  const [picked, setPicked] = createSignal(["report.pdf"]);
  return (
    <Stack>
      <Checkbox
        label="All files"
        checked={picked().length === files.length}
        mixed={picked().length > 0 && picked().length < files.length}
        setChecked={(on) => setPicked(on ? files : [])}
      />
      <Stack class="pl-6">
        <For each={files}>
          {(file) => (
            <Checkbox
              label={file}
              checked={picked().includes(file)}
              setChecked={(on) =>
                setPicked((all) => (on ? [...all, file] : all.filter((one) => one !== file)))
              }
            />
          )}
        </For>
      </Stack>
    </Stack>
  );
}
