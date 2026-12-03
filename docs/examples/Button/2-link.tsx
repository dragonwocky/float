import ArrowRight from "@lucide/solid/icons/arrow-right";
import Button from "sparks/Button";
import Icon from "sparks/Icon";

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
