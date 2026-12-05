import { createSignal } from "solid-js";
import Switch from "sparks/Switch";

export default function Setting() {
  const [compact, setCompact] = createSignal(false);
  return <Switch label="Compact rows" checked={compact()} setChecked={setCompact} />;
}
