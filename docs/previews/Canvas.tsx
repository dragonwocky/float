import { Badge, Canvas, CanvasLayer, Stack, Surface, Text } from "@dragonwocky/float";
import { For } from "solid-js";

const services = [
    { id: "web", image: "nginx:1.27", up: true, at: { x: -220, y: -100 } },
    { id: "api", image: "node:24", up: true, at: { x: 20, y: -40 } },
    { id: "worker", image: "node:24", up: false, at: { x: -150, y: 40 } },
  ],
  boxes = services.map(({ id }) => ({ id, width: 208, height: 92 })),
  // placed close together, so it isn't zoomed out to fit them
  moved = Object.fromEntries(services.map(({ id, at }) => [id, at]));

export default function Preview() {
  return (
    <Canvas label="Services" boxes={boxes} moved={moved} setMoved={() => {}} class="h-80 w-120">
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
