import { Button, Icon, KbdGroup, mod, Stack, Surface } from "@dragonwocky/float";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";

// open, as it's shown on hover, below its button
export default function Tooltip() {
  return (
    <Stack gap="related" align="center">
      <Button variant="secondary" label="Search">
        <Icon>
          <MagnifierIcon />
        </Icon>
      </Button>
      <Surface variant="overlay" class="flex items-center gap-2 py-1 pr-1 pl-2 text-xs font-medium">
        Search
        <KbdGroup keys={[mod, "K"]} />
      </Surface>
    </Stack>
  );
}
