import ArrowRight from "@lucide/solid/icons/arrow-right";
import { Button, Icon } from "sparks";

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
