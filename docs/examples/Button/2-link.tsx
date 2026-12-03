import ArrowRight from "@lucide/solid/icons/arrow-right";
import Button from "sparks/Button";

export default function AsLink() {
  return (
    <Button href="/components">
      All components
      <ArrowRight />
    </Button>
  );
}
