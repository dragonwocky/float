import { Palette, type PaletteItem, toast } from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { CopyIcon } from "@solar-icons/solid-v2/bold/copy";
import { FileTextIcon } from "@solar-icons/solid-v2/bold/file-text";
import { TrashBinMinimalisticIcon } from "@solar-icons/solid-v2/bold/trash-bin-minimalistic";

const items: PaletteItem[] = [
  { group: "Document", label: "Quarterly report", icon: () => <FileTextIcon />, href: "#" },
  {
    group: "Action",
    label: "Duplicate",
    icon: () => <CopyIcon />,
    run: () => toast("Duplicated."),
  },
  {
    group: "Action",
    label: "Delete",
    icon: () => <TrashBinMinimalisticIcon />,
    run: () => toast("Deleted."),
  },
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
