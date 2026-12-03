import Surface, { Inner } from "sparks/Surface";

export default function Concentric() {
  return (
    <Surface overlay pad="tight" class="w-56 text-sm">
      <Inner selected class="px-3 py-2">
        Selected
      </Inner>
      <Inner class="px-3 py-2">Not selected</Inner>
    </Surface>
  );
}
