import { Button, Icon } from "@dragonwocky/sparks";
import ArrowRight from "@lucide/solid/icons/arrow-right";

export default function AsLink() {
  return (
    <Button href="/components">
      All components
      <Icon>
        <ArrowRight />
      </Icon>
    </Button>
  );
}
