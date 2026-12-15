import { Palette, type PaletteItem, toast } from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import BookOpen from "@lucide/solid/icons/book-open";
import KeyRound from "@lucide/solid/icons/key-round";
import LifeBuoy from "@lucide/solid/icons/life-buoy";
import Mail from "@lucide/solid/icons/mail";

const help: PaletteItem[] = [
  { group: "Guides", label: "Setting up a project", icon: () => <BookOpen />, href: "#" },
  { group: "Guides", label: "Rotating an API key", icon: () => <KeyRound />, href: "#" },
  {
    group: "Support",
    label: "Email support",
    icon: () => <Mail />,
    run: () => toast("Opening a new email to support."),
  },
  { group: "Support", label: "Service status", icon: () => <LifeBuoy />, href: "#" },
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
