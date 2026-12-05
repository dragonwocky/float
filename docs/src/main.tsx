import SearchIcon from "@lucide/solid/icons/search";
import { render } from "@solidjs/web";
import { For } from "solid-js";
import Commands, { setCommands } from "sparks/Commands";
import Loader from "sparks/Loader";
import Page from "sparks/Page";
import Route from "sparks/Route";
import Shell from "sparks/Shell";
import { shortcuts } from "sparks/shortcuts";
import Sidebar, { Section, Item } from "sparks/Sidebar";
import Toasts from "sparks/Toast";

import { search } from "./commands";
import ComponentPage from "./ComponentPage";
import { components, groups } from "./docs";
import Examples, { ExamplePage, pageExamples } from "./Examples";
import Group from "./Group";
import NotFound from "./NotFound";
import { groupSlug, pages } from "./pages";
import Start from "./Start";
import Theming from "./Theming";

render(
  () => (
    <Shell>
      <Loader />
      <Commands search={search} />
      <Toasts />
      <Sidebar>
        <Item label="Search" shortcut={shortcuts.commands} bar onClick={() => setCommands(true)}>
          <SearchIcon />
        </Item>
        <For each={pages}>
          {(page) => (
            <Item label={page.label} href={page.href}>
              {page.icon()}
            </Item>
          )}
        </For>
        <For each={groups}>
          {(group) => (
            <Section label={group} href={`/${groupSlug(group)}`}>
              <For each={components.filter((doc) => doc.group === group)}>
                {(doc) => <Item label={doc.name} href={`/${groupSlug(group)}/${doc.name}`} />}
              </For>
            </Section>
          )}
        </For>
        <Section label="Examples" href="/examples">
          <For each={pageExamples}>
            {(example) => <Item label={example.title} href={`/examples/${example.name}`} />}
          </For>
        </Section>
      </Sidebar>
      <Page restore>
        <Route pattern="*">
          <NotFound />
        </Route>
        <Route pattern={{ pathname: "/" }}>
          <Start />
        </Route>
        <Route pattern={{ pathname: "/theming{/}?" }}>
          <Theming />
        </Route>
        <Route pattern={{ pathname: "/examples{/}?" }}>
          <Examples />
        </Route>
        <Route pattern={{ pathname: "/examples/:name{/}?" }}>
          <ExamplePage />
        </Route>
        {/* each group's own, rather than /:group, which would match the pages above too */}
        <For each={groups}>
          {(group) => (
            <>
              <Route pattern={{ pathname: `/${groupSlug(group)}{/}?` }}>
                <Group group={group} />
              </Route>
              <Route pattern={{ pathname: `/${groupSlug(group)}/:name{/}?` }}>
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
