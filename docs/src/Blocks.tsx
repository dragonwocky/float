import { For, Show, useContext, type Component } from "solid-js";
import List from "sparks/List";
import { Parameters } from "sparks/Route";
import Row from "sparks/Row";
import Stack from "sparks/Stack";
import Text from "sparks/Text";
import Title from "sparks/Title";

import Example from "./Example";
import NotFound from "./NotFound";

// the app shell renders itself as it's imported, so only its source is loaded
const rendered = import.meta.glob<Component>(["../../blocks/*.tsx", "!../../blocks/AppShell.tsx"], {
    eager: true,
    import: "default",
  }),
  sources = import.meta.glob<string>("../../blocks/*.tsx", {
    eager: true,
    import: "default",
    query: "?raw",
  });

const blocks = [
  {
    name: "AppShell",
    title: "App shell",
    description:
      "The sidebar, command menu, toasts and page that every route sits in, with a not-found route. This site is built on it.",
  },
  {
    name: "ResourceList",
    title: "Resource list",
    description:
      "A page of things to open, filtered by a search, which draws its own skeleton while it loads.",
  },
  {
    name: "DetailPage",
    title: "Detail page",
    description:
      "One thing, under the page that lists it, with its actions in a menu and views in tabs.",
  },
  {
    name: "ConfirmDelete",
    title: "Confirm delete",
    description:
      "A dialog that asks for the name of what's deleted before deleting it. A failure is shown in the dialog, and success in a toast once it closes.",
  },
];

const note: Component = () => (
  <Text tone="muted">You're looking at it: this site is built on this shell.</Text>
);

export default function Blocks() {
  return (
    <Stack gap="section" class="max-w-4xl">
      <div>
        <Title title="Blocks" />
        <Text tone="muted">
          Whole pages and flows, to copy into your app and change. They're built from sparks'
          components alone, with stand-ins where your data goes.
        </Text>
      </div>
      <List>
        <For each={blocks}>
          {(block) => (
            <Row href={`/blocks/${block.name}`}>
              <Stack gap="related">
                <span>{block.title}</span>
                <Text tone="muted" size="small">
                  {block.description}
                </Text>
              </Stack>
            </Row>
          )}
        </For>
      </List>
    </Stack>
  );
}

function BlockPage() {
  const params = useContext(Parameters),
    block = () => blocks.find((block) => block.name === params?.()?.name);
  return (
    <Show when={block()} fallback={<NotFound />}>
      {(block) => {
        const path = () => `../../blocks/${block().name}.tsx`;
        return (
          <Stack gap="group" class="max-w-4xl">
            <div>
              <Title title={block().title} parents={[{ label: "Blocks", href: "/blocks" }]} />
              <Text tone="muted">{block().description}</Text>
            </div>
            <Example
              example={{
                name: block().name,
                title: block().title,
                render: rendered[path()] ?? note,
                source: sources[path()],
              }}
            />
          </Stack>
        );
      }}
    </Show>
  );
}

export { BlockPage, blocks };
