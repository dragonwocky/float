import { match, rank } from "@dragonwocky/psyche";
import {
  Commands,
  setCommands,
  type Command,
  Page,
  Profile,
  Route,
  Shell,
  mod,
  Sidebar,
  Item,
  Title,
  Toasts,
} from "@dragonwocky/sparks";
import FolderKanban from "@lucide/solid/icons/folder-kanban";
import House from "@lucide/solid/icons/house";
import SearchIcon from "@lucide/solid/icons/search";
import Settings from "@lucide/solid/icons/settings";

const pages: Command[] = [
  { group: "Pages", label: "Home", href: "/", icon: () => <House /> },
  { group: "Pages", label: "Projects", href: "/projects", icon: () => <FolderKanban /> },
  { group: "Pages", label: "Settings", href: "/settings", icon: () => <Settings /> },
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
  return (
    <Shell>
      <Commands search={search} />
      <Toasts />
      <Sidebar footer={<Profile name="Ada Lovelace" email="ada@example.com" href="/settings" />}>
        <Item label="Search" shortcut={[mod, "K"]} bar onClick={() => setCommands(true)}>
          <SearchIcon />
        </Item>
        {pages.map((page) => (
          <Item label={page.label} href={page.href!}>
            {page.icon()}
          </Item>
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
