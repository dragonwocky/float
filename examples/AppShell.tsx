import FolderKanban from "@lucide/solid/icons/folder-kanban";
import House from "@lucide/solid/icons/house";
import SearchIcon from "@lucide/solid/icons/search";
import Settings from "@lucide/solid/icons/settings";
import { render } from "@solidjs/web";
import { match, rank } from "psyche";
import Commands, { setCommands, type Command } from "sparks/Commands";
import Loader from "sparks/Loader";
import Page from "sparks/Page";
import Profile from "sparks/Profile";
import Route from "sparks/Route";
import Shell from "sparks/Shell";
import { shortcuts } from "sparks/shortcuts";
import Sidebar, { Item } from "sparks/Sidebar";
import Text from "sparks/Text";
import Title from "sparks/Title";
import Toasts from "sparks/Toast";

const pages: Command[] = [
  { group: "Pages", label: "Home", href: "/", icon: () => <House /> },
  { group: "Pages", label: "Projects", href: "/projects", icon: () => <FolderKanban /> },
  { group: "Pages", label: "Settings", href: "/settings", icon: () => <Settings /> },
];

// best matches first; every page when nothing's typed
const search = (typed: string) =>
  typed
    ? rank(pages.map((page) => ({ page, score: match(typed, page.label).score }))).map(
        ({ page }) => page,
      )
    : pages;

render(
  () => (
    <Shell>
      <Loader />
      <Commands search={search} />
      <Toasts />
      <Sidebar footer={<Profile name="Ada Lovelace" email="ada@example.com" href="/settings" />}>
        <Item label="Search" shortcut={shortcuts.commands} bar onClick={() => setCommands(true)}>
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
          <Title title="Not found" />
          <Text tone="muted">There's nothing here.</Text>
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
  ),
  document.querySelector("#root")!,
);
