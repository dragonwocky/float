import { Surface, Inner } from "@dragonwocky/sparks";

export default function Concentric() {
  return (
    <Surface overlay pad="tight" class="w-56">
      <Inner selected>Selected</Inner>
      <Inner>Not selected</Inner>
    </Surface>
  );
}
