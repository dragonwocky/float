import { Dot } from "@dragonwocky/float";

export default function OnACorner() {
  return (
    <Dot tone="success" label="Online">
      <span
        role="img"
        aria-label="Ada Lovelace"
        class="flex size-10 items-center justify-center rounded-md bg-fl-tint text-fl-on-tint font-medium"
      >
        AL
      </span>
    </Dot>
  );
}
