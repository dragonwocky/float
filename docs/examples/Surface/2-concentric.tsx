import { Surface, SurfaceLayer } from "@dragonwocky/float";

export default function Concentric() {
  return (
    <Surface variant="overlay" pad="tight" class="w-56">
      <SurfaceLayer selected>Selected</SurfaceLayer>
      <SurfaceLayer>Not selected</SurfaceLayer>
    </Surface>
  );
}
