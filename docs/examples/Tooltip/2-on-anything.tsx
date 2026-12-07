import Info from "@lucide/solid/icons/info";
import { createUniqueId } from "solid-js";
import { hint, Tooltip } from "sparks";

export default function OnAnything() {
  const tip = createUniqueId();
  return (
    <>
      <span role="img" aria-label="Synced an hour ago" {...hint(tip)} class="flex w-fit">
        <Info aria-hidden="true" class="size-4 text-sp-muted" />
      </span>
      <Tooltip id={tip} side="top">
        Synced an hour ago
      </Tooltip>
    </>
  );
}
