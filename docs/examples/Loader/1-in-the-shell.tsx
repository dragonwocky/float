import type { ParentProps } from "solid-js";
import Loader from "sparks/Loader";
import Shell from "sparks/Shell";

// once, around every route, so it runs whenever the page changes
export default function InTheShell(props: ParentProps) {
  return (
    <Shell>
      <Loader />
      {props.children}
    </Shell>
  );
}
