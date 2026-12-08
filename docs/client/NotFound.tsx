import { Button, route, Title, Icon } from "@dragonwocky/sparks";
import Refresh from "@lucide/solid/icons/refresh-cw";
import Rocket from "@lucide/solid/icons/rocket";

export default function NotFound() {
  return (
    <>
      <Title title="Page not found" description="This page could not be found." />
      <div class="mt-6 flex gap-2">
        <Button href="/" accent>
          <Icon>
            <Rocket />
          </Icon>
          Getting started
        </Button>
        <Button href={route().href}>
          <Icon>
            <Refresh />
          </Icon>
          Reload
        </Button>
      </div>
    </>
  );
}
