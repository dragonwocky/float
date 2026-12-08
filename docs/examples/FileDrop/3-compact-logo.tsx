import { FileDrop } from "@dragonwocky/sparks";
import { createSignal } from "solid-js";

export default function CompactLogo() {
  const [logo, setLogo] = createSignal<File[]>([]);
  return (
    <FileDrop
      label="Logo"
      compact
      files={logo()}
      setFiles={setLogo}
      accept="image/*"
      hint="A PNG or SVG, at least 128px square."
      class="max-w-sm"
    />
  );
}
