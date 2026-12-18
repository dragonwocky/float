import { Button, Empty } from "@dragonwocky/float";
import { MagnifierXIcon } from "@solar-icons/solid-v2/bold/magnifier-x";

export default function WithAnAction() {
  return (
    <Empty
      icon={<MagnifierXIcon />}
      title="No matching invoices"
      description="Nothing matches these filters. Try a wider date range."
      actions={<Button variant="secondary">Clear filters</Button>}
    />
  );
}
