import { createUniqueId } from "solid-js";
import { buttonClass } from "sparks/Button";
import Tooltip, { interestTrigger } from "sparks/Tooltip";

export default function Trigger() {
  const tip = createUniqueId();
  return (
    <>
      <button type="button" interestfor={tip} class={[buttonClass(), interestTrigger]}>
        Publish
      </button>
      <Tooltip id={tip} shortcut={["⌘", "↵"]}>
        Publish
      </Tooltip>
    </>
  );
}
