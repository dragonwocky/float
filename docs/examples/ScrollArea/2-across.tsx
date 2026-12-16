import { ScrollArea, Surface } from "@dragonwocky/float";
import { For } from "solid-js";

// a hue every 36 degrees, around the wheel
const hues = Array.from({ length: 10 }, (_, i) => i * 36);

export default function Across() {
  return (
    <Surface class="max-w-md">
      <ScrollArea label="Swatches" orientation="horizontal" show="always">
        <div class="flex gap-3 p-4 pb-5">
          <For each={hues}>
            {(hue) => (
              <div
                style={{ background: `oklch(0.7 0.15 ${hue})` }}
                class="size-20 shrink-0 rounded-md"
              />
            )}
          </For>
        </div>
      </ScrollArea>
    </Surface>
  );
}
