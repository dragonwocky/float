import {
  Badge,
  Command,
  mod,
  Page,
  Palette,
  railed,
  Route,
  Shell,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Stack,
  Title,
  Toaster,
} from "@dragonwocky/float";
import PaletteIcon from "@lucide/solid/icons/palette";
import Rocket from "@lucide/solid/icons/rocket";
import SearchIcon from "@lucide/solid/icons/search";
import { render } from "@solidjs/web";
import { For, Show } from "solid-js";

import { version } from "../../package.json";
import { hrefOf, search, searching, setSearching } from "./commands";
import DocPage from "./DocPage";
import { docPages, groups } from "./docs";
import float from "./float.svg";
import GettingStarted from "./GettingStarted";
import NotFound from "./NotFound";
import Theming from "./Theming";

render(
  () => (
    <Shell>
      <Command
        label="Search the docs"
        shortcut={[mod, "K"]}
        open={searching()}
        setOpen={setSearching}
      >
        <Palette search={search} />
      </Command>
      <Toaster />
      <Sidebar
        brand={
          <Stack orientation="horizontal" gap="related" wrap={false}>
            <img src={float} alt="float" class="size-4" />
            <Show when={!railed()}>
              <Badge>v{version}</Badge>
            </Show>
          </Stack>
        }
      >
        <SidebarItem label="Search" shortcut={[mod, "K"]} bar onClick={() => setSearching(true)}>
          <SearchIcon />
        </SidebarItem>
        <SidebarItem label="Getting started" href="/">
          <Rocket />
        </SidebarItem>
        <SidebarItem label="Theming" href="/theming">
          <PaletteIcon />
        </SidebarItem>
        <For each={groups}>
          {(group) => (
            <SidebarGroup label={group}>
              <For each={docPages.filter((page) => page[0].group === group)}>
                {(page) => <SidebarItem label={page[0].name} href={hrefOf(page[0].name)} />}
              </For>
            </SidebarGroup>
          )}
        </For>
      </Sidebar>
      <Page>
        <Route pattern="*">
          <NotFound />
        </Route>
        <Route pattern={{ pathname: "/" }}>
          <Stack gap="section">
            <Title
              title="Float"
              description="Float is a layered design system for apps and docs."
            />
            <GettingStarted />
          </Stack>
        </Route>
        <Route pattern={{ pathname: "/theming{/}?" }}>
          <Stack gap="section">
            <Title title="Theming" />
            <Theming />
          </Stack>
        </Route>
        <For each={docPages}>
          {(page) => (
            <Route pattern={{ pathname: `${hrefOf(page[0].name)}{/}?` }}>
              <DocPage docs={page} />
            </Route>
          )}
        </For>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);
