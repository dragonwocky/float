import { Surface, SurfaceInner } from "@dragonwocky/float";

export default function Concentric() {
  return (
    <Surface variant="overlay" pad="tight" class="w-56">
      <SurfaceInner selected>Selected</SurfaceInner>
      <SurfaceInner>Not selected</SurfaceInner>
    </Surface>
  );
}
