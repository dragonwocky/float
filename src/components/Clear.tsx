import { CloseIcon } from "@solar-icons/solid-v2/bold/close";

import Button from "./Button";
import Icon from "./Icon";

// a field's clear button, over its right end: the field leaves room for it, e.g. with pr-9
export default function Clear(props: { label: string; onClick: () => void }) {
  return (
    <Button
      size="small"
      label={props.label}
      onClick={props.onClick}
      class="absolute right-1 top-1/2 -translate-y-1/2"
    >
      <Icon>
        <CloseIcon />
      </Icon>
    </Button>
  );
}
