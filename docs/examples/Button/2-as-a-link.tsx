import { Button, Icon } from "@dragonwocky/float";
import ArrowRight from "@lucide/solid/icons/arrow-right";

export default function AsALink() {
  return (
    <Button href="/components">
      All components
      <Icon>
        <ArrowRight />
      </Icon>
    </Button>
  );
}
