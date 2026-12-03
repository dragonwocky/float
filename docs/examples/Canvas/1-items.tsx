import { createSignal, For } from "solid-js";
import Canvas, { CanvasItem } from "sparks/Canvas";
import Surface from "sparks/Surface";
import Text from "sparks/Text";

const boxes = ["web", "api", "db", "cache"].map((id) => ({ id, width: 160, height: 72 }));

export default function Items() {
  const [moved, setMoved] = createSignal({});
  return (
    <div class="flex flex-col h-96">
      <Canvas label="Services" boxes={boxes} moved={moved()} setMoved={setMoved}>
        <For each={boxes}>
          {(box) => (
            <CanvasItem id={box.id}>
              <Surface pad="normal" class="w-40 h-18">
                <Text>{box.id}</Text>
              </Surface>
            </CanvasItem>
          )}
        </For>
      </Canvas>
    </div>
  );
}
