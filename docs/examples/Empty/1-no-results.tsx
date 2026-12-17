import { Button, Empty } from "@dragonwocky/float";
import SearchX from "@lucide/solid/icons/search-x";

export default function NoResults() {
  return (
    <Empty
      icon={<SearchX />}
      title="No matching invoices"
      description="Nothing matches these filters. Try a wider date range."
      actions={<Button variant="secondary">Clear filters</Button>}
    />
  );
}
