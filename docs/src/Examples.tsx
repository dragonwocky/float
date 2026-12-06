import { For, Show, useContext, type Component } from "solid-js";
import List, { Row } from "sparks/List";
import { Parameters } from "sparks/Route";
import Stack from "sparks/Stack";
import Text from "sparks/Text";
import Title from "sparks/Title";

import Example from "./Example";
import NotFound from "./NotFound";

const rendered = import.meta.glob<Component>("../../examples/*.tsx", {
    eager: true,
    import: "default",
  }),
  sources = import.meta.glob<string>("../../examples/*.tsx", {
    eager: true,
    import: "default",
    query: "?raw",
  });

const pageExamples = [
  {
    name: "ResourceList",
    title: "Resource list",
    description:
      "A page of things to open, filtered by a search, which draws its own skeleton while it loads.",
  },
];

export default function Examples() {
  return (
    <div class="max-w-4xl">
      <Title
        title="Examples"
        description="Whole pages and flows, to copy into your app and change. They're built from sparks' components alone, with stand-ins where your data goes."
      />
      <List>
        <For each={pageExamples}>
          {(example) => (
            <Row href={`/examples/${example.name}`}>
              <Stack gap="related">
                <span>{example.title}</span>
                <Text tone="muted" size="small">
                  {example.description}
                </Text>
              </Stack>
            </Row>
          )}
        </For>
      </List>
    </div>
  );
}

function ExamplePage() {
  const params = useContext(Parameters),
    found = () => pageExamples.find((example) => example.name === params?.()?.name);
  return (
    <Show when={found()} fallback={<NotFound />}>
      {(example) => {
        const path = () => `../../examples/${example().name}.tsx`;
        return (
          <div class="max-w-4xl">
            <Title
              title={example().title}
              parents={[{ label: "Examples", href: "/examples" }]}
              description={example().description}
            />
            <Example
              example={{
                dir: "examples",
                name: example().name,
                title: example().title,
                render: rendered[path()],
                source: sources[path()],
              }}
            />
          </div>
        );
      }}
    </Show>
  );
}

export { ExamplePage, pageExamples };
