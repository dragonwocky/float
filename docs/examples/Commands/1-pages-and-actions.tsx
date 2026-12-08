import { match, rank } from "@dragonwocky/psyche";
import { Commands, type Command, mod, toggleScheme } from "@dragonwocky/sparks";
import House from "@lucide/solid/icons/house";
import Inbox from "@lucide/solid/icons/inbox";
import SunMoon from "@lucide/solid/icons/sun-moon";

const commands: Command[] = [
  { group: "Go to", label: "Home", icon: () => <House />, href: "/" },
  { group: "Go to", label: "Inbox", icon: () => <Inbox />, href: "/inbox" },
  {
    group: "Action",
    label: "Toggle theme",
    icon: () => <SunMoon />,
    run: toggleScheme,
    shortcut: [mod, "⇧", "L"],
  },
];

// every command until something's typed, then the best matches first
const search = (typed: string) =>
  typed
    ? rank(
        commands.map((command) => ({
          command,
          score: match(typed, `${command.label} ${command.group}`).score,
        })),
      ).map(({ command }) => command)
    : commands;

export default function PagesAndActions() {
  return <Commands search={search} />;
}
