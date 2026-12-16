import LoaderCircle from "@lucide/solid/icons/loader-circle";

import type { textTones } from "../styles";
import type { Class } from "../types";
import Icon from "./Icon";

// an Icon that spins while something loads; slowed, not stopped, for reduced motion, so it still
// reads as working
export default function Spinner(props: {
  // "" when text beside it says what's loading
  label?: string;
  tone?: keyof typeof textTones;
  class?: Class;
}) {
  return (
    <Icon
      label={props.label ?? "Loading"}
      tone={props.tone}
      class={["[&>svg]:animate-spin motion-reduce:[&>svg]:[animation-duration:3s]", props.class]}
    >
      <LoaderCircle />
    </Icon>
  );
}
