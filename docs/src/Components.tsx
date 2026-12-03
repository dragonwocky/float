import { For } from "solid-js";
import Heading from "sparks/Heading";
import List from "sparks/List";
import Row from "sparks/Row";
import Stack from "sparks/Stack";
import Text from "sparks/Text";
import Title from "sparks/Title";

import { components, groups } from "./docs";
import { groupId } from "./pages";
import Prose from "./Prose";

export default function Components() {
  return (
    <div class="max-w-4xl">
      <Title title="Components" />
      <Stack gap="section">
        <For each={groups}>
          {(group) => (
            <section>
              <Heading level={2} id={groupId(group)} class="scroll-mt-8">
                {group}
              </Heading>
              <List>
                <For each={components.filter((doc) => doc.group === group)}>
                  {(doc) => (
                    <Row href={`/components/${doc.name}`}>
                      <Stack gap="related">
                        <span>{doc.name}</span>
                        <Text tone="muted" size="small">
                          <Prose text={doc.description} />
                        </Text>
                      </Stack>
                    </Row>
                  )}
                </For>
              </List>
            </section>
          )}
        </For>
      </Stack>
    </div>
  );
}
