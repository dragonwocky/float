import { For } from "solid-js";
import List, { Row } from "sparks/List";
import Stack from "sparks/Stack";
import Text from "sparks/Text";
import Title from "sparks/Title";

import { components, type Doc } from "./docs";
import { groupSlug } from "./pages";
import Prose from "./Prose";

// a group's components, each with what it's for
export default function Index(props: { group: Doc["group"] }) {
  return (
    <div class="max-w-4xl">
      <Title title={props.group} />
      <List>
        <For each={components.filter((doc) => doc.group === props.group)}>
          {(doc) => (
            <Row href={`/${groupSlug(props.group)}/${doc.name}`}>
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
    </div>
  );
}
