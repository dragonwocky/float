import { Badge, Canvas, CanvasLayer, Stack, Surface, Text } from "@dragonwocky/float";
import { createSignal, For } from "solid-js";

const services = [
    { id: "web", image: "nginx:1.27", up: true },
    { id: "api", image: "node:24", up: true },
    { id: "worker", image: "node:24", up: false },
    { id: "db", image: "postgres:17", up: true },
    { id: "cache", image: "valkey:8", up: true },
  ],
  // each card's size, so the Canvas can place them before they're drawn
  boxes = services.map(({ id }) => ({ id, width: 208, height: 92 }));

// cards spread over a surface that scrolls both ways and zooms; drag one to move it
export default function CardsOnACanvas() {
  const [moved, setMoved] = createSignal({});
  return (
    <Canvas label="Services" boxes={boxes} moved={moved()} setMoved={setMoved} class="h-96">
      <For each={services}>
        {(service) => (
          <CanvasLayer id={service.id}>
            <Surface pad="normal" class="w-52 h-23">
              <Stack gap="related">
                <Stack orientation="horizontal" justify="between" wrap={false}>
                  <Text>{service.id}</Text>
                  <Badge tone={service.up ? "success" : "danger"}>
                    {service.up ? "Running" : "Stopped"}
                  </Badge>
                </Stack>
                <Text size="small" tone="muted" class="font-mono">
                  {service.image}
                </Text>
              </Stack>
            </Surface>
          </CanvasLayer>
        )}
      </For>
    </Canvas>
  );
}
