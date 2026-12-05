import { createSignal } from "solid-js";
import Radio from "sparks/Radio";
import Stack from "sparks/Stack";

export default function States() {
  const [region, setRegion] = createSignal<string>();
  return (
    <Stack gap="group">
      <Radio
        label="Region"
        hint="Where your data is stored. It can't be changed later."
        error={region() ? undefined : "Choose a region."}
        value={region()}
        setValue={setRegion}
        options={[
          { value: "au", label: "Australia" },
          { value: "eu", label: "Europe" },
        ]}
      />
      <Radio
        label="Backups"
        disabled
        value="daily"
        options={[
          { value: "daily", label: "Daily" },
          { value: "hourly", label: "Hourly" },
        ]}
      />
    </Stack>
  );
}
