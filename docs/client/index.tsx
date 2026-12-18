import {
  Badge,
  Modal,
  mod,
  Page,
  Palette,
  railed,
  route,
  Route,
  Shell,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Stack,
  Title,
  Toaster,
} from "@dragonwocky/float";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";
import { Palette2Icon } from "@solar-icons/solid-v2/bold/palette-2";
import { RocketIcon } from "@solar-icons/solid-v2/bold/rocket";
import { Widget5Icon } from "@solar-icons/solid-v2/bold/widget-5";
import { render } from "@solidjs/web";
import { For, Show } from "solid-js";

import { version } from "../../package.json";
import { hrefOf, search, searching, setSearching } from "./commands";
import DocPage from "./DocPage";
import { docPages, groups } from "./docs";
import EditorComponents from "./EditorComponents";
import float from "./float.svg";
import FullCanvas from "./FullCanvas";
import GettingStarted from "./GettingStarted";
import NotFound from "./NotFound";
import Theming from "./Theming";

render(
  () => (
    <Shell>
      <Modal
        label="Search the docs"
        shortcut={[mod, "K"]}
        open={searching()}
        setOpen={setSearching}
        // near the top, so its list can grow below, a column, so the list shrinks to fit
        class="w-full max-w-2xl self-start md:mt-[20dvh] flex flex-col"
      >
        <Palette search={search} />
      </Modal>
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
          <MagnifierIcon />
        </SidebarItem>
        <SidebarItem label="Getting started" href="/">
          <RocketIcon />
        </SidebarItem>
        <SidebarItem label="Theming" href="/theming">
          <Palette2Icon />
        </SidebarItem>
        <SidebarItem label="Editor components" href="/editor-components">
          <Widget5Icon />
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
      <Page fill={route().pathname === "/canvas/full-page"}>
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
        <Route pattern={{ pathname: "/canvas/full-page" }}>
          <FullCanvas />
        </Route>
        <Route pattern={{ pathname: "/theming{/}?" }}>
          <Stack gap="section">
            <Title title="Theming" />
            <Theming />
          </Stack>
        </Route>
        <Route pattern={{ pathname: "/editor-components{/}?" }}>
          <Stack gap="section">
            <Title
              title="Editor components"
              description="Your own components, in a RichEditor's text."
            />
            <EditorComponents />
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
