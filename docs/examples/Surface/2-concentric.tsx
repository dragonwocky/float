import { Surface, Inner } from "@dragonwocky/float";

export default function Concentric() {
  return (
    <Surface variant="overlay" pad="tight" class="w-56">
      <Inner selected>Selected</Inner>
      <Inner>Not selected</Inner>
    </Surface>
  );
}
