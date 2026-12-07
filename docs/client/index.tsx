import Palette from "@lucide/solid/icons/palette";
import Rocket from "@lucide/solid/icons/rocket";
import SearchIcon from "@lucide/solid/icons/search";
import { render } from "@solidjs/web";
import { For } from "solid-js";
import {
  Commands,
  setCommands,
  Page,
  Route,
  Shell,
  shortcuts,
  Sidebar,
  Group,
  Item,
  Toasts,
} from "sparks";

import { search, slug } from "./commands";
import ComponentList from "./DocList";
import ComponentPage from "./DocPage";
import { docs, groups } from "./docs";
import GettingStarted from "./GettingStarted";
import NotFound from "./NotFound";
import Theming from "./Theming";

render(
  () => (
    <Shell>
      <Commands search={search} />
      <Toasts />
      <Sidebar>
        <Item label="Search" shortcut={shortcuts.commands} bar onClick={() => setCommands(true)}>
          <SearchIcon />
        </Item>
        <Item label="Getting started" href="/">
          <Rocket />
        </Item>
        <Item label="Theming" href="/theming">
          <Palette />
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
