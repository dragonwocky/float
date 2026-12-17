import { Button, Icon } from "@dragonwocky/float";
import { ArrowRightIcon } from "@solar-icons/solid-v2/bold/arrow-right";

export default function AsALink() {
  return (
    <Button variant="secondary" href="#">
      All components
      <Icon>
        <ArrowRightIcon />
      </Icon>
    </Button>
  );
}
