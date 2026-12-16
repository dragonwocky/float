import {
  Button,
  Command,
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
import FolderKanban from "@lucide/solid/icons/folder-kanban";
import House from "@lucide/solid/icons/house";
import SearchIcon from "@lucide/solid/icons/search";
import Settings from "@lucide/solid/icons/settings";
import { createSignal } from "solid-js";

const pages: PaletteItem[] = [
  { group: "Pages", label: "Home", href: "#", icon: () => <House /> },
  { group: "Pages", label: "Projects", href: "#", icon: () => <FolderKanban /> },
  { group: "Pages", label: "Settings", href: "#", icon: () => <Settings /> },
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
      <Command label="Search" shortcut={[mod, "K"]} open={searching()} setOpen={setSearching}>
        <Palette search={search} />
      </Command>
      <Toaster />
      <Sidebar
        footer={
          <Button href="#" class="w-full">
            <Profile name="Ada Lovelace" email="ada@example.com" />
          </Button>
        }
      >
        <SidebarItem label="Search" shortcut={[mod, "K"]} bar onClick={() => setSearching(true)}>
          <SearchIcon />
        </SidebarItem>
        {pages.map((page) => (
          <SidebarItem label={page.label} href={page.href!}>
            {page.icon()}
          </SidebarItem>
        ))}
      </Sidebar>
      <Page restore>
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
