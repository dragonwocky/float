import { FileDrop } from "@dragonwocky/float";
import { createSignal } from "solid-js";

export default function Compact() {
  const [logo, setLogo] = createSignal<File[]>([]);
  return (
    <FileDrop
      label="Logo"
      variant="compact"
      files={logo()}
      setFiles={setLogo}
      accept="image/*"
      hint="A PNG or SVG, at least 128px square."
      class="max-w-sm"
    />
  );
}
