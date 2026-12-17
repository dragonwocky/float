import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import type { Class } from "../types";
import Heading from "./Heading";
import Icon from "./Icon";
import Stack from "./Stack";
import Text from "./Text";

// why there's nothing to show, and what to do about it, e.g. no results, a 404 or an error
export default function Empty(props: {
  title: string;
  // large, above the title
  icon?: JSX.Element;
  description?: JSX.Element;
  // e.g. a Button that adds the first
  actions?: JSX.Element;
  class?: Class;
}) {
  return (
    <Stack gap="group" align="start" class={props.class}>
      <Show when={props.icon}>
        <Icon tone="muted" class="text-3xl">
          {props.icon}
        </Icon>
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
