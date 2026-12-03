import { dynamic } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import { buttonClass, buttonProps, interestTrigger, type ButtonProps } from "../styles";
import Tooltip from "./Tooltip";

export default function Button(
  props: ButtonProps<{
    accent?: boolean;
    // its keys, shown in a tooltip, e.g. from sparks/shortcuts
    shortcut?: { keys: string[]; aria: string };
  }>,
) {
  const Button = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId();
  return (
    <>
      <Button
        {...buttonProps(props)}
        data-bone
        aria-keyshortcuts={props.shortcut?.aria}
        interestfor={props.shortcut ? tip : undefined}
        class={[buttonClass(props.accent), props.shortcut && interestTrigger, props.class]}
      >
        {props.children}
      </Button>
      <Show when={props.shortcut}>
        {(shortcut) => <Tooltip id={tip} shortcut={shortcut().keys} />}
      </Show>
    </>
  );
}

export { type ButtonProps };
