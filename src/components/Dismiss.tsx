import { CloseIcon } from "@solar-icons/solid-v2/bold/close";

import type { Class } from "../types";
import Button from "./Button";
import Icon from "./Icon";

// the close button in a Notice's, toast's or Dialog's corner: a line tall, so it centres on the
// first line beside it; a cap tall beside a trimmed one, e.g. a Dialog's title
export default function Dismiss(props: {
  label: string;
  onClick: (event: MouseEvent & { currentTarget: HTMLButtonElement }) => void;
  trimmed?: boolean;
  // its place, e.g. a grid cell or a corner
  class?: Class;
}) {
  return (
    <span class={["flex items-center", props.trimmed ? "h-[1cap]" : "h-lh", props.class]}>
      <Button size="small" label={props.label} onClick={props.onClick}>
        <Icon>
          <CloseIcon />
        </Icon>
      </Button>
    </span>
  );
}
