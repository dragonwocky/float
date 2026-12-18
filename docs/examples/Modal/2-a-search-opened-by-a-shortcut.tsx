import {
  Button,
  Icon,
  Modal,
  Palette,
  type PaletteItem,
  mod,
  setScheme,
  toggleScheme,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { ContrastIcon } from "@solar-icons/solid-v2/bold/contrast";
import { FolderIcon } from "@solar-icons/solid-v2/bold/folder";
import { HomeIcon } from "@solar-icons/solid-v2/bold/home";
import { InboxIcon } from "@solar-icons/solid-v2/bold/inbox";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";
import { MonitorIcon } from "@solar-icons/solid-v2/bold/monitor";
import { createSignal } from "solid-js";

const commands: PaletteItem[] = [
  { group: "Pages", label: "Home", icon: () => <HomeIcon />, href: "#" },
  { group: "Pages", label: "Inbox", icon: () => <InboxIcon />, href: "#" },
  {
    group: "Actions",
    label: "Toggle theme",
    icon: () => <ContrastIcon />,
    run: toggleScheme,
    shortcut: [mod, "⇧", "L"],
  },
  {
    group: "Actions",
    label: "Use system theme",
    icon: () => <MonitorIcon />,
    run: () => setScheme("system"),
  },
];

// a stand-in for fetching them, when it's opened rather than on every page
const [projects, setProjects] = createSignal<PaletteItem[]>([]),
  loadProjects = async () =>
    setProjects(
      ["Website", "Mobile app"].map((label) => ({
        group: "Projects",
        label,
        icon: () => <FolderIcon />,
        href: "#",
      })),
    );

// every command until something's typed, then the best matches first
const search = (typed: string) =>
  typed
    ? rank(
        [...commands, ...projects()].map((command) => ({
          command,
          score: match(typed, `${command.label} ${command.group}`).score,
        })),
      ).map(({ command }) => command)
    : [...commands, ...projects()];

// the app's search: a Palette in a Modal, opened by its shortcut or its button, and closed once
// one's run. this site's is mod K, so this one's mod ⇧ K
export default function ASearchOpenedByAShortcut() {
  const [open, setOpen] = createSignal(false),
    shortcut = [mod, "⇧", "K"];
  return (
    <>
      <Button variant="secondary" shortcut={shortcut} onClick={() => setOpen(true)}>
        <Icon>
          <MagnifierIcon />
        </Icon>
        Search
      </Button>
      <Modal
        label="Search"
        shortcut={shortcut}
        open={open()}
        setOpen={(to) => {
          // loaded as it opens, so new projects show up
          if (to) loadProjects();
          setOpen(to);
        }}
        // near the top, so its list can grow below, a column, so the list shrinks to fit
        class="w-full max-w-2xl self-start md:mt-[20dvh] flex flex-col"
      >
        <Palette search={search} />
      </Modal>
    </>
  );
}
