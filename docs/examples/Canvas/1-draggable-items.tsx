import { Canvas, CanvasLayer, Surface, Text } from "@dragonwocky/float";
import { createSignal, For } from "solid-js";

const boxes = ["web", "api", "db", "cache"].map((id) => ({ id, width: 160, height: 72 }));

export default function DraggableItems() {
  const [moved, setMoved] = createSignal({});
  return (
    <Canvas label="Services" boxes={boxes} moved={moved()} setMoved={setMoved} class="h-96">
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
