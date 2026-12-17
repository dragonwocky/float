import { Palette, type PaletteItem, toast } from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { BookIcon } from "@solar-icons/solid-v2/bold/book";
import { HelpIcon } from "@solar-icons/solid-v2/bold/help";
import { KeyIcon } from "@solar-icons/solid-v2/bold/key";
import { LetterIcon } from "@solar-icons/solid-v2/bold/letter";

const help: PaletteItem[] = [
  { group: "Guides", label: "Setting up a project", icon: () => <BookIcon />, href: "#" },
  { group: "Guides", label: "Rotating an API key", icon: () => <KeyIcon />, href: "#" },
  {
    group: "Support",
    label: "Email support",
    icon: () => <LetterIcon />,
    run: () => toast("Opening a new email to support."),
  },
  { group: "Support", label: "Service status", icon: () => <HelpIcon />, href: "#" },
];

// in a help page, rather than over it: every topic until something's typed
const search = (typed: string) =>
  typed
    ? rank(
        help.map((item) => ({ item, score: match(typed, `${item.label} ${item.group}`).score })),
      ).map(({ item }) => item)
    : help;

export default function InAPage() {
  return (
    <Palette search={search} label="Search help" placeholder="Search help..." class="max-w-lg" />
  );
}
