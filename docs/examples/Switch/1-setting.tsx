import { createSignal } from "solid-js";
import { Switch } from "sparks";

export default function Setting() {
  const [compact, setCompact] = createSignal(false);
  return <Switch label="Compact rows" checked={compact()} setChecked={setCompact} />;
}
