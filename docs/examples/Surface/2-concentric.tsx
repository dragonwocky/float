import Surface from "sparks/Surface";

export default function Concentric() {
  return (
    <Surface overlay pad="tight" class="w-56 text-sm">
      <div class="px-3 py-2 rounded-(--sp-inner) bg-sp-selected">Selected</div>
      <div class="px-3 py-2">Not selected</div>
    </Surface>
  );
}
