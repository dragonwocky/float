import { Button, Stack, Title, Icon } from "@dragonwocky/float";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";
import { RocketIcon } from "@solar-icons/solid-v2/bold/rocket";

import { setSearching } from "./commands";

export default function NotFound() {
  return (
    <Stack gap="group">
      <Title title="Page not found" description="This page could not be found." />
      <Stack orientation="horizontal" gap="related">
        <Button href="/" variant="accent">
          <Icon>
            <RocketIcon />
          </Icon>
          Getting started
        </Button>
        <Button onClick={() => setSearching(true)}>
          <Icon>
            <MagnifierIcon />
          </Icon>
          Search
        </Button>
      </Stack>
    </Stack>
  );
}
