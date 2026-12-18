import { LoaderIcon } from "@solar-icons/solid-v2/bold/loader";

import { useLocale } from "../locale";
import type { textTones } from "../styles";
import type { Class } from "../types";
import Icon from "./Icon";

// an Icon that spins while something loads; slowed, not stopped, for reduced motion, so it still
// reads as working
export default function Spinner(props: {
  /**
   * What's loading, read out in its place. Give it `""` when text beside it already says.
   * @default "Loading"
   */
  label?: string;
  /** Its colour, as Icon's; without one, it's the colour of the text around it. */
  tone?: keyof typeof textTones;
  /** For position. */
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
