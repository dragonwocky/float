import { Button, setCommand, Stack, Title, Icon } from "@dragonwocky/float";
import Rocket from "@lucide/solid/icons/rocket";
import Search from "@lucide/solid/icons/search";

export default function NotFound() {
  return (
    <Stack gap="group">
      <Title title="Page not found" description="This page could not be found." />
      <Stack direction="horizontal" gap="related">
        <Button href="/" variant="accent">
          <Icon>
            <Rocket />
          </Icon>
          Getting started
        </Button>
        <Button onClick={() => setCommand(true)}>
          <Icon>
            <Search />
          </Icon>
          Search
        </Button>
      </Stack>
    </Stack>
  );
}
