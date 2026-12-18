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
import { BookIcon } from "@solar-icons/solid-v2/bold/book";
import { MagnifierIcon } from "@solar-icons/solid-v2/bold/magnifier";
import { render } from "@solidjs/web";
import { For, Show } from "solid-js";

import { version } from "../../package.json";
import { guideOf, hrefOf, isUtility, search, searching, setSearching } from "./commands";
import Components from "./Components";
import DocPage from "./DocPage";
import { docs } from "./docs";
import float from "./float.svg";
import FullCanvas from "./FullCanvas";
import Guide from "./Guide";
import NotFound from "./NotFound";
import { topics } from "./topics";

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
        {/* every topic's guide, with its icon, so each is on the rail too */}
        <SidebarGroup label="Quick start">
          <For each={topics}>
            {(topic) => (
              <SidebarItem label={topic.name} href={guideOf(topic.name)}>
                <topic.icon />
              </SidebarItem>
            )}
          </For>
        </SidebarGroup>
        <SidebarGroup label="Reference" href="/reference" icon={<BookIcon />}>
          <For each={docs.filter((doc) => !isUtility(doc.name))}>
            {(doc) => <SidebarItem label={doc.name} href={hrefOf(doc.name)} />}
          </For>
        </SidebarGroup>
        <SidebarGroup label="Utilities">
          <For each={docs.filter((doc) => isUtility(doc.name))}>
            {(doc) => <SidebarItem label={doc.name} href={hrefOf(doc.name)} />}
          </For>
        </SidebarGroup>
      </Sidebar>
      <Page fill={route().pathname === "/canvas/full-page"}>
        <Route pattern="*">
          <NotFound />
        </Route>
        <Route pattern={{ pathname: "/canvas/full-page" }}>
          <FullCanvas />
        </Route>
        <For each={topics}>
          {(topic) => (
            <Route pattern={{ pathname: `${guideOf(topic.name)}{/}?` }}>
              <Stack gap="section">
                <Title title={topic.name} description={topic.description} />
                <Guide topic={topic} />
              </Stack>
            </Route>
          )}
        </For>
        <Route pattern={{ pathname: "/reference{/}?" }}>
          <Stack gap="section">
            <Title
              title="Reference"
              description="Every component, live. Open one for its props and more examples."
            />
            <Components />
          </Stack>
        </Route>
        <For each={docs}>
          {(doc) => (
            <Route pattern={{ pathname: `${hrefOf(doc.name)}{/}?` }}>
              <DocPage doc={doc} />
            </Route>
          )}
        </For>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);
