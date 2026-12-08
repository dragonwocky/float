import { dynamic } from "@solidjs/web";
import { createUniqueId, Show } from "solid-js";

import { ariaKeys } from "../shortcuts";
import { buttonClass, buttonProps, interestTrigger, type ButtonProps } from "../styles";
import Tooltip from "./Tooltip";

export default function Button(
  props: ButtonProps<{
    accent?: boolean;
    // its keys, shown in a tooltip, e.g. [mod, "K"]
    shortcut?: string[];
  }>,
) {
  const Button = dynamic(() => ("href" in props ? "a" : "button")),
    tip = createUniqueId();
  return (
    <>
      <Button
        {...buttonProps(props)}
        data-bone
        aria-keyshortcuts={props.shortcut && ariaKeys(props.shortcut)}
        interestfor={props.shortcut ? tip : undefined}
        class={[buttonClass(props.accent), props.shortcut && interestTrigger, props.class]}
      >
        {props.children}
      </Button>
      <Show when={props.shortcut}>{(shortcut) => <Tooltip id={tip} shortcut={shortcut()} />}</Show>
    </>
  );
}

export { type ButtonProps };
