import {
  Modal,
  Button,
  mod,
  Page,
  Palette,
  type PaletteItem,
  Profile,
  Route,
  Shell,
  Sidebar,
  SidebarItem,
  Title,
  Toaster,
} from "@dragonwocky/float";
import { match, rank } from "@dragonwocky/psyche";
import { FolderKanbanIcon } from "@solar-icons/solid-v2/bold/folder-kanban";
import { HomeIcon } from "@solar-icons/solid-v2/bold/home";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";
import { SettingsIcon } from "@solar-icons/solid-v2/bold/settings";
import { createSignal } from "solid-js";

const pages: PaletteItem[] = [
  { group: "Pages", label: "Home", href: "#", icon: () => <HomeIcon /> },
  { group: "Pages", label: "Projects", href: "#", icon: () => <FolderKanbanIcon /> },
  { group: "Pages", label: "Settings", href: "#", icon: () => <SettingsIcon /> },
];

// every page until something's typed, then the best matches first
const search = (typed: string) =>
  typed
    ? rank(pages.map((page) => ({ page, score: match(typed, page.label).score }))).map(
        ({ page }) => page,
      )
    : pages;

// rendered once, at the root: what the whole app shows once, then the Sidebar and the Page
export default function TheWholeApp() {
  // opened by its shortcut, or by the Sidebar's Search
  const [searching, setSearching] = createSignal(false);
  return (
    <Shell>
      <Modal
        label="Search"
        shortcut={[mod, "K"]}
        open={searching()}
        setOpen={setSearching}
        class="w-full max-w-2xl self-start md:mt-[20dvh] flex flex-col"
      >
        <Palette search={search} />
      </Modal>
      <Toaster />
      <Sidebar
        footer={
          <Button href="#" class="w-full">
            <Profile name="Ada Lovelace" email="ada@example.com" />
          </Button>
        }
      >
        <SidebarItem label="Search" shortcut={[mod, "K"]} bar onClick={() => setSearching(true)}>
          <MagnifierIcon />
        </SidebarItem>
        {pages.map((page) => (
          <SidebarItem label={page.label} href={page.href!}>
            {page.icon()}
          </SidebarItem>
        ))}
      </Sidebar>
      <Page>
        <Route pattern="*">
          <Title title="Not found" description="There's nothing here." />
        </Route>
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
        <Route pattern={{ pathname: "/projects{/}?" }}>
          <Title title="Projects" />
        </Route>
        <Route pattern={{ pathname: "/settings{/}?" }}>
          <Title title="Settings" />
        </Route>
      </Page>
    </Shell>
  );
}
