import { Canvas, CanvasLayer, Surface, Text } from "@dragonwocky/float";
import { createSignal, For } from "solid-js";

// a Canvas filling the Page, to see its dots beside the Shell's grain
const boxes = ["web", "api", "worker", "db", "cache", "queue", "cdn", "auth"].map((id) => ({
  id,
  width: 160,
  height: 72,
}));

export default function FullCanvas() {
  const [moved, setMoved] = createSignal({});
  return (
    <Canvas label="Services" boxes={boxes} moved={moved()} setMoved={setMoved} class="h-full">
      <For each={boxes}>
        {(box) => (
          <CanvasLayer id={box.id}>
            <Surface pad="normal" class="w-40 h-18">
              <Text>{box.id}</Text>
            </Surface>
          </CanvasLayer>
        )}
      </For>
    </Canvas>
  );
}
