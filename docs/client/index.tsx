import {
  Badge,
  Command,
  mod,
  Page,
  Palette,
  railed,
  Route,
  Section,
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
import { search, searching, setSearching, slug } from "./commands";
import { docs, groups } from "./docs";
import DocSection from "./DocSection";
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
          <Stack orientation="horizontal" gap="related" wrap={false} breakpoint="none">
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
        <SidebarItem label="Getting started" href="/#getting-started">
          <Rocket />
        </SidebarItem>
        <SidebarItem label="Theming" href="/#theming">
          <PaletteIcon />
        </SidebarItem>
        <For each={groups}>
          {(group) => (
            <SidebarGroup label={group}>
              <For each={docs.filter((doc) => doc.group === group)}>
                {(doc) => <SidebarItem label={doc.name} href={`/#${slug(doc.name)}`} />}
              </For>
            </SidebarGroup>
          )}
        </For>
      </Sidebar>
      <Page restore>
        <Route pattern="*">
          <NotFound />
        </Route>
        {/* every guide and component, one after another, in the sidebar's order */}
        <Route pattern={{ pathname: "/" }}>
          {/* twice a section's gap, so whole components stand apart more than their parts */}
          <Stack gap="section" class="gap-y-20">
            <Title
              title="Float"
              description="Float is a layered design system for apps and docs."
            />
            <Section title="Getting started" id="getting-started" natural>
              <GettingStarted />
            </Section>
            <Section title="Theming" id="theming" natural>
              <Theming />
            </Section>
            <For each={groups}>
              {(group) => (
                <For each={docs.filter((doc) => doc.group === group)}>
                  {(doc) => <DocSection doc={doc} />}
                </For>
              )}
            </For>
          </Stack>
        </Route>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);
