import { For, Show, useContext } from "solid-js";
import Heading from "sparks/Heading";
import { Parameters } from "sparks/Route";
import Stack from "sparks/Stack";
import Text from "sparks/Text";
import Title from "sparks/Title";

import { components, examples } from "./docs";
import Example from "./Example";
import NotFound from "./NotFound";
import Prose from "./Prose";

function Bullets(props: { items: string[] }) {
  return (
    <ul class="max-w-prose list-disc pl-5 space-y-2 text-sm marker:text-sp-subtle">
      <For each={props.items}>
        {(item) => (
          <li>
            <Prose text={item} />
          </li>
        )}
      </For>
    </ul>
  );
}

export default function ComponentPage() {
  const params = useContext(Parameters),
    doc = () => components.find((doc) => doc.name === params?.()?.name);
  return (
    <Show when={doc()} fallback={<NotFound />}>
      {(doc) => (
        <Stack gap="section" class="max-w-4xl">
          <div>
            <Title title={doc().name} parent={{ label: "Components", href: "/components" }} />
            <Stack>
              <Text tone="muted">
                <Prose text={doc().description} />
              </Text>
              <pre class="font-mono text-sm text-sp-muted">
                {doc().imports ?? `import ${doc().name} from "sparks/${doc().name}";`}
              </pre>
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
                <Bullets items={rules()} />
              </section>
            )}
          </Show>
          <section>
            <Heading level={2}>Props</Heading>
            {/* shortcut: a plain table until Table exists */}
            <table class="w-full text-sm text-left">
              <thead class="text-xs text-sp-muted">
                <tr>
                  <th class="py-2 pr-4 font-medium">Prop</th>
                  <th class="py-2 pr-4 font-medium">Type</th>
                  <th class="py-2 pr-4 font-medium">Default</th>
                  <th class="py-2 font-medium">Description</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-sp-border border-t border-sp-border align-top">
                <For each={doc().props}>
                  {(prop) => (
                    <tr>
                      <td class="py-2 pr-4 font-mono">{prop.name}</td>
                      <td class="py-2 pr-4 font-mono text-sp-muted">{prop.type}</td>
                      <td class="py-2 pr-4 font-mono text-sp-muted">{prop.default ?? "—"}</td>
                      <td class="py-2">
                        <Prose text={prop.description} />
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </section>
          <section>
            <Heading level={2}>Accessibility</Heading>
            <Bullets items={doc().accessibility} />
          </section>
          <Show when={doc().dos || doc().donts}>
            <section>
              <Heading level={2}>Usage</Heading>
              <Stack gap="group">
                <Show when={doc().dos}>
                  {(dos) => (
                    <div>
                      <Heading level={3}>Do</Heading>
                      <Bullets items={dos()} />
                    </div>
                  )}
                </Show>
                <Show when={doc().donts}>
                  {(donts) => (
                    <div>
                      <Heading level={3}>Don't</Heading>
                      <Bullets items={donts()} />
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
