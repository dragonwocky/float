import { For, Show, useContext } from "solid-js";
import Bullets from "sparks/Bullets";
import Code from "sparks/Code";
import Heading from "sparks/Heading";
import { Parameters } from "sparks/Route";
import Stack from "sparks/Stack";
import Table from "sparks/Table";
import Text from "sparks/Text";
import Title from "sparks/Title";

import { components, examples, type Doc } from "./docs";
import Example from "./Example";
import NotFound from "./NotFound";
import { groupSlug } from "./pages";
import Prose from "./Prose";

const bullets = (items: string[]) => items.map((item) => <Prose text={item} />);

// a component's page, under its group's
export default function ComponentPage(props: { group: Doc["group"] }) {
  const params = useContext(Parameters),
    doc = () =>
      components.find((doc) => doc.group === props.group && doc.name === params?.()?.name);
  return (
    <Show when={doc()} fallback={<NotFound />}>
      {(doc) => (
        <Stack gap="section" class="max-w-4xl">
          <div>
            <Title
              title={doc().name}
              parents={[{ label: doc().group, href: `/${groupSlug(doc().group)}` }]}
            />
            <Stack>
              <Text tone="muted">
                <Prose text={doc().description} />
              </Text>
              <Code
                code={doc().imports ?? `import ${doc().name} from "sparks/${doc().name}";`}
                lang="ts"
              />
            </Stack>
          </div>
          <For each={examples(doc().name)}>
            {(example) => (
              <section>
                <Heading level={2}>{example.title}</Heading>
                <Example example={example} />
              </section>
            )}
          </For>
          <Show when={doc().enforces}>
            {(rules) => (
              <section>
                <Heading level={2}>What it enforces</Heading>
                <Bullets>{bullets(rules())}</Bullets>
              </section>
            )}
          </Show>
          <Show when={doc().props.length}>
            <section>
              <Heading level={2}>Props</Heading>
              <Table
                caption="Props"
                hideCaption
                rows={doc().props}
                columns={[
                  { label: "Prop", header: true, class: "font-mono", cell: (prop) => prop.name },
                  { label: "Type", class: "font-mono text-sp-muted", cell: (prop) => prop.type },
                  {
                    label: "Default",
                    class: "font-mono text-sp-muted",
                    cell: (prop) => prop.default ?? "—",
                  },
                  { label: "Description", cell: (prop) => <Prose text={prop.description} /> },
                ]}
              />
            </section>
          </Show>
          <section>
            <Heading level={2}>Accessibility</Heading>
            <Bullets>{bullets(doc().accessibility)}</Bullets>
          </section>
          <Show when={doc().dos || doc().donts}>
            <section>
              <Heading level={2}>Usage</Heading>
              <Stack gap="group">
                <Show when={doc().dos}>
                  {(dos) => (
                    <div>
                      <Heading level={3}>Do</Heading>
                      <Bullets>{bullets(dos())}</Bullets>
                    </div>
                  )}
                </Show>
                <Show when={doc().donts}>
                  {(donts) => (
                    <div>
                      <Heading level={3}>Don't</Heading>
                      <Bullets>{bullets(donts())}</Bullets>
                    </div>
                  )}
                </Show>
              </Stack>
            </section>
          </Show>
        </Stack>
      )}
    </Show>
  );
}
