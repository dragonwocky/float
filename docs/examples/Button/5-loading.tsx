import { Button } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// a spinner over its label while it saves, as wide as it was, and focus stays on it
export default function Loading() {
  const [saving, setSaving] = createSignal(false);
  return (
    <Button
      variant="accent"
      loading={saving()}
      onClick={() => {
        setSaving(true);
        setTimeout(() => setSaving(false), 2000);
      }}
    >
      Save changes
    </Button>
  );
}
