import { Button, Stack, Title, Icon } from "@dragonwocky/float";
import Rocket from "@lucide/solid/icons/rocket";
import Search from "@lucide/solid/icons/search";

import { setSearching } from "./commands";

export default function NotFound() {
  return (
    <Stack gap="group">
      <Title title="Page not found" description="This page could not be found." />
      <Stack orientation="horizontal" gap="related">
        <Button href="/" variant="accent">
          <Icon>
            <Rocket />
          </Icon>
          Getting started
        </Button>
        <Button onClick={() => setSearching(true)}>
          <Icon>
            <Search />
          </Icon>
          Search
        </Button>
      </Stack>
    </Stack>
  );
}
