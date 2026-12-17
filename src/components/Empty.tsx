import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import type { Class } from "../types";
import Heading from "./Heading";
import Icon from "./Icon";
import Stack from "./Stack";
import Text from "./Text";

// why there's nothing, and what to do about it, e.g. in a ListEmpty or a TableEmpty
export default function Empty(props: {
  title: string;
  // on a tile, filled as an Avatar is
  icon?: JSX.Element;
  description?: JSX.Element;
  // e.g. a Button that adds the first
  actions?: JSX.Element;
  class?: Class;
}) {
  return (
    <Stack gap="group" align="start" class={props.class}>
      <Show when={props.icon}>
        <span class="flex size-10 items-center justify-center rounded-md bg-fl-selected forced-colors:border">
          <Icon tone="muted">{props.icon}</Icon>
        </span>
      </Show>
      <Stack gap="related">
        <Heading level={3}>{props.title}</Heading>
        <Show when={props.description}>
          <Text tone="muted">{props.description}</Text>
        </Show>
      </Stack>
      <Show when={props.actions}>
        <Stack orientation="horizontal" gap="related">
          {props.actions}
        </Stack>
      </Show>
    </Stack>
  );
}
