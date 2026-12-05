import { createSignal } from "solid-js";
import Stack from "sparks/Stack";
import Switch from "sparks/Switch";

export default function States() {
  const [previews, setPreviews] = createSignal(true);
  return (
    <Stack>
      <Switch
        label="Preview deployments"
        hint="A deployment for every branch that's pushed."
        checked={previews()}
        setChecked={setPreviews}
      />
      <Switch label="Custom domains" hint="Available on the Pro plan." disabled checked={false} />
    </Stack>
  );
}
