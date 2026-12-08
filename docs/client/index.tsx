import {
  Palette,
  setPalette,
  Page,
  Route,
  Shell,
  mod,
  Sidebar,
  Group,
  Item,
  Toasts,
} from "@dragonwocky/sparks";
import PaletteIcon from "@lucide/solid/icons/palette";
import Rocket from "@lucide/solid/icons/rocket";
import SearchIcon from "@lucide/solid/icons/search";
import { render } from "@solidjs/web";
import { For } from "solid-js";

import { search, slug } from "./commands";
import ComponentList from "./DocList";
import ComponentPage from "./DocPage";
import { docs, groups } from "./docs";
import float from "./float.svg";
import GettingStarted from "./GettingStarted";
import NotFound from "./NotFound";
import Theming from "./Theming";

render(
  () => (
    <Shell>
      <Palette search={search} />
      <Toasts />
      <Sidebar brand={<img src={float} alt="sparks" class="size-4" />}>
        <Item label="Search" shortcut={[mod, "K"]} bar onClick={() => setPalette(true)}>
          <SearchIcon />
        </Item>
        <Item label="Getting started" href="/">
          <Rocket />
        </Item>
        <Item label="Theming" href="/theming">
          <PaletteIcon />
        </Item>
        <For each={groups}>
          {(group) => (
            <Group label={group} href={`/${slug(group)}`}>
              <For each={docs.filter((doc) => doc.group === group)}>
                {(doc) => <Item label={doc.name} href={`/${slug(group)}/${doc.name}`} />}
              </For>
            </Group>
          )}
        </For>
      </Sidebar>
      <Page restore>
        <Route pattern="*">
          <NotFound />
        </Route>
        <Route pattern={{ pathname: "/" }}>
          <GettingStarted />
        </Route>
        <Route pattern={{ pathname: "/theming{/}?" }}>
          <Theming />
        </Route>
        <For each={groups}>
          {(group) => (
            <>
              <Route pattern={{ pathname: `/${slug(group)}{/}?` }}>
                <ComponentList group={group} />
              </Route>
              <Route pattern={{ pathname: `/${slug(group)}/:name{/}?` }}>
                <ComponentPage group={group} />
              </Route>
            </>
          )}
        </For>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);
