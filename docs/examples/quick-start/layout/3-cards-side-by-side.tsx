import {
  AspectRatio,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Heading,
  Icon,
  Meter,
  ScrollArea,
  Separator,
  Stack,
  Surface,
  SurfaceLayer,
  Text,
} from "@dragonwocky/float";
import { GlobeIcon } from "@solar-icons/solid-v2/bold/globe";
import { PenIcon } from "@solar-icons/solid-v2/bold/pen";
import { For } from "solid-js";

import ada from "../../ada-lovelace.jpg";

const regions = [
    { name: "Sydney", latency: 12 },
    { name: "Singapore", latency: 94 },
    { name: "Frankfurt", latency: 288 },
  ],
  releases = Array.from({ length: 12 }, (_, i) => ({
    version: `1.${12 - i}.0`,
    when: `${i + 1}d ago`,
  }));

// cards side by side that wrap on a narrow screen, each laid out inside with Stacks: the gap says
// how related things are, as nothing has margins of its own
export default function CardsSideBySide() {
  return (
    <Stack gap="group">
      <Stack orientation="horizontal" justify="between">
        <Stack gap="related">
          <Heading level={3}>Website</Heading>
          <Text tone="muted">The marketing site, served from three regions.</Text>
        </Stack>
        <AvatarGroup label="Ada, Grace and Alan" max={3}>
          <Avatar name="Ada Lovelace" picture={ada} />
          <Avatar name="Grace Hopper" />
          <Avatar name="Alan Turing" />
        </AvatarGroup>
      </Stack>
      <Stack orientation="horizontal" gap="group" responsive align="start">
        <Surface
          title="Preview"
          description="production"
          actions={
            <Button size="small" label="Open the site">
              <Icon>
                <GlobeIcon />
              </Icon>
            </Button>
          }
          pad="normal"
          class="grow basis-64"
        >
          <AspectRatio ratio={16 / 9}>
            <img src={ada} alt="The site's home page" />
          </AspectRatio>
        </Surface>
        <Surface title="Usage" pad="normal" class="grow basis-64">
          <Stack gap="group">
            <Meter label="Bandwidth" value={62} max={100} format={(gb) => `${gb} of 100 GB`} />
            <Meter
              label="Builds"
              value={340}
              max={400}
              low={200}
              high={350}
              optimum={0}
              format={(builds) => `${builds} of 400`}
            />
            <Separator />
            <Text size="small" tone="muted">
              Resets on the first of the month.
            </Text>
          </Stack>
        </Surface>
      </Stack>
      <Stack orientation="horizontal" gap="group" responsive align="start">
        {/* layers whose corners follow the card's at any padding */}
        <Surface
          title="Regions"
          description="the primary's chosen"
          pad="tight"
          class="grow basis-48"
        >
          <For each={regions}>
            {(region, i) => (
              <SurfaceLayer selected={i() === 0}>
                <Stack orientation="horizontal" justify="between" class="grow">
                  <Text>{region.name}</Text>
                  <Text size="small" tone="muted" class="tabular-nums">
                    {region.latency} ms
                  </Text>
                </Stack>
              </SurfaceLayer>
            )}
          </For>
        </Surface>
        {/* a card of its own height, whose list scrolls inside it */}
        <Surface
          title="Releases"
          actions={
            <Button size="small" label="Edit release notes">
              <Icon>
                <PenIcon />
              </Icon>
            </Button>
          }
          class="grow basis-64"
        >
          <ScrollArea label="Releases" class="h-48" content="p-4">
            <Stack gap="related">
              <For each={releases}>
                {(release, i) => (
                  <Stack orientation="horizontal" justify="between">
                    <Text class="font-mono">{release.version}</Text>
                    <Stack orientation="horizontal" gap="related">
                      {i() === 0 && <Badge tone="success">Live</Badge>}
                      <Text size="small" tone="muted">
                        {release.when}
                      </Text>
                    </Stack>
                  </Stack>
                )}
              </For>
            </Stack>
          </ScrollArea>
        </Surface>
      </Stack>
    </Stack>
  );
}
