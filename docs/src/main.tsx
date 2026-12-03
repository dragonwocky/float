import SearchIcon from "@lucide/solid/icons/search";
import { render } from "@solidjs/web";
import { For } from "solid-js";
import CommandMenu, { setCommandMenu } from "sparks/CommandMenu";
import Loader from "sparks/Loader";
import Page from "sparks/Page";
import Route from "sparks/Route";
import Shell from "sparks/Shell";
import { shortcuts } from "sparks/shortcuts";
import Sidebar, { SidebarGroup, SidebarLink } from "sparks/Sidebar";
import Toasts from "sparks/Toast";

import { search } from "./commands";
import ComponentPage from "./ComponentPage";
import Components from "./Components";
import { components, groups } from "./docs";
import Examples, { ExamplePage, pageExamples } from "./Examples";
import NotFound from "./NotFound";
import { groupId, pages } from "./pages";
import Start from "./Start";
import Theming from "./Theming";

render(
  () => (
    <Shell>
      <Loader />
      <CommandMenu search={search} />
      <Toasts />
      <Sidebar>
        <SidebarLink
          label="Search"
          shortcut={shortcuts.commandMenu}
          bar
          onClick={() => setCommandMenu(true)}
        >
          <SearchIcon />
        </SidebarLink>
        <For each={pages}>
          {(page) => (
            <SidebarLink label={page.label} href={page.href}>
              {page.icon()}
            </SidebarLink>
          )}
        </For>
        <For each={groups}>
          {(group) => (
            <SidebarGroup label={group} href={`/components#${groupId(group)}`}>
              <For each={components.filter((doc) => doc.group === group)}>
                {(doc) => <SidebarLink label={doc.name} href={`/components/${doc.name}`} />}
              </For>
            </SidebarGroup>
          )}
        </For>
        <SidebarGroup label="Examples" href="/examples">
          <For each={pageExamples}>
            {(example) => <SidebarLink label={example.title} href={`/examples/${example.name}`} />}
          </For>
        </SidebarGroup>
      </Sidebar>
      <Page restore class="px-4 py-6 sm:px-10 sm:py-8">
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
        <Route pattern={{ pathname: "/components{/}?" }}>
          <Components />
        </Route>
        <Route pattern={{ pathname: "/components/:name{/}?" }}>
          <ComponentPage />
        </Route>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);
