import { Stack, Switch } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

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
      <Switch label="Two-factor sign-in" error="Required by your organisation." checked={false} />
      <Switch label="Custom domains" hint="Available on the Pro plan." disabled checked={false} />
    </Stack>
  );
}
