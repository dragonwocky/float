import { List, Row, Stack, Text, Title } from "@dragonwocky/float";
import { For } from "solid-js";

import { slug } from "./commands";
import { docs, type Doc } from "./docs";
import Prose from "./Prose";

// a group's components, each with what it's for
export default function ComponentList(props: { group: Doc["group"] }) {
  return (
    <Stack gap="group" class="max-w-4xl">
      <Title title={props.group} />
      <List>
        <For each={docs.filter((doc) => doc.group === props.group)}>
          {(doc) => (
            <Row href={`/${slug(props.group)}/${doc.name}`}>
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
    </Stack>
  );
}
