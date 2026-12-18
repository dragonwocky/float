import { Checkbox, Stack, Switch } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a Switch takes effect at once; a Checkbox is saved with its form
export default function ASwitchAndACheckbox() {
  const [compact, setCompact] = createSignal(false),
    [terms, setTerms] = createSignal(false);
  return (
    <Stack gap="group" class="max-w-sm">
      <Switch label="Compact rows" checked={compact()} setChecked={setCompact} />
      <Checkbox label="I accept the terms" checked={terms()} setChecked={setTerms} />
    </Stack>
  );
}
