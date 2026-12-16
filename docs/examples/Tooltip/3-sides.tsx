import { Badge, hint, Stack, Tooltip } from "@dragonwocky/float";
import { createUniqueId, For } from "solid-js";

// each side of what it's on, on hover; it flips to the other where there's no room
export default function Sides() {
  return (
    <Stack orientation="horizontal" gap="related">
      <For each={["top", "bottom", "left", "right"] as const}>
        {(side) => {
          const tip = createUniqueId();
          return (
            <>
              <span {...hint(tip)} class="flex">
                <Badge>{side}</Badge>
              </span>
              <Tooltip id={tip} side={side}>
                On the {side}
              </Tooltip>
            </>
          );
        }}
      </For>
    </Stack>
  );
}
