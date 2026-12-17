import { hint, Icon, Tooltip } from "@dragonwocky/float";
import Info from "@lucide/solid/icons/info";
import { createUniqueId } from "solid-js";

export default function OnAnything() {
  const tip = createUniqueId();
  return (
    <>
      <span role="img" aria-label="Synced an hour ago" {...hint(tip)} class="flex w-fit">
        <Icon tone="muted">
          <Info />
        </Icon>
      </span>
      <Tooltip id={tip} side="top">
        Synced an hour ago
      </Tooltip>
    </>
  );
}
