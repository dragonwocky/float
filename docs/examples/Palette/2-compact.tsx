import { Palette, type PaletteItem, toast } from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import Copy from "@lucide/solid/icons/copy";
import FileText from "@lucide/solid/icons/file-text";
import Trash from "@lucide/solid/icons/trash";

const items: PaletteItem[] = [
  { group: "Document", label: "Quarterly report", icon: () => <FileText />, href: "#" },
  { group: "Action", label: "Duplicate", icon: () => <Copy />, run: () => toast("Duplicated.") },
  { group: "Action", label: "Delete", icon: () => <Trash />, run: () => toast("Deleted.") },
];

// the best match first, whatever its group, which ends its row
const search = (typed: string) =>
  typed
    ? rank(
        items.map((item) => ({ item, score: match(typed, `${item.label} ${item.group}`).score })),
      ).map(({ item }) => item)
    : items;

export default function Compact() {
  return <Palette variant="compact" search={search} class="max-w-lg" />;
}
