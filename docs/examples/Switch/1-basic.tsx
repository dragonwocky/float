import { Switch } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function Basic() {
  const [compact, setCompact] = createSignal(false);
  return <Switch label="Compact rows" checked={compact()} setChecked={setCompact} />;
}
