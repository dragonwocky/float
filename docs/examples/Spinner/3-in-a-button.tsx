import { Button, Spinner } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// disabled while it saves, with a spinner beside its label; decorative, as the label says it
export default function InAButton() {
  const [saving, setSaving] = createSignal(false);
  return (
    <Button
      variant="accent"
      disabled={saving()}
      onClick={() => {
        setSaving(true);
        setTimeout(() => setSaving(false), 2000);
      }}
    >
      {saving() && <Spinner label="" />}
      {saving() ? "Saving" : "Save"}
    </Button>
  );
}
