import { LoaderIcon } from "@solar-icons/solid-v2/bold/loader";

import { useLocale } from "../locale";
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
  const words = useLocale();
  return (
    <Icon
      label={props.label ?? words.loading}
      tone={props.tone}
      class={["[&>svg]:animate-spin motion-reduce:[&>svg]:[animation-duration:3s]", props.class]}
    >
      <LoaderIcon />
    </Icon>
  );
}
