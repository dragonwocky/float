import Command from "@lucide/solid/icons/command";
import FolderKanban from "@lucide/solid/icons/folder-kanban";
import House from "@lucide/solid/icons/house";
import Settings from "@lucide/solid/icons/settings";
import { render } from "@solidjs/web";
import { match, rank } from "psyche";
import CommandMenu, { setCommandMenu, type Command as CommandItem } from "sparks/CommandMenu";
import Loader from "sparks/Loader";
import Page from "sparks/Page";
import Profile from "sparks/Profile";
import Route from "sparks/Route";
import { shortcuts } from "sparks/shortcuts";
import Sidebar, { SidebarLink } from "sparks/Sidebar";
import Text from "sparks/Text";
import Title from "sparks/Title";
import Toasts from "sparks/Toast";

const pages: CommandItem[] = [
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
    <div class="flex w-full h-full bg-sp-canvas text-sp-fg">
      <Loader />
      <CommandMenu search={search} />
      <Toasts />
      <Sidebar footer={<Profile name="Ada Lovelace" email="ada@example.com" />}>
        <SidebarLink
          label="Search"
          shortcut={shortcuts.commandMenu}
          onClick={() => setCommandMenu(true)}
        >
          <Command />
        </SidebarLink>
        {pages.map((page) => (
          <SidebarLink label={page.label} href={page.href!}>
            {page.icon()}
          </SidebarLink>
        ))}
      </Sidebar>
      <div class="w-full min-w-0 m-2">
        <Page restore class="px-4 py-6 sm:px-10 sm:py-8">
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
      </div>
    </div>
  ),
  document.querySelector("#root")!,
);
