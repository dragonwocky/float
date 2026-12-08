import { Button, setPalette, Title, Icon } from "@dragonwocky/float";
import Rocket from "@lucide/solid/icons/rocket";
import Search from "@lucide/solid/icons/search";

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
        <Button onClick={() => setPalette(true)}>
          <Icon>
            <Search />
          </Icon>
          Search
        </Button>
      </div>
    </>
  );
}
