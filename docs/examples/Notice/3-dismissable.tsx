import { Notice } from "@dragonwocky/float";

// news that's read once: its close button hides it
export default function Dismissable() {
  return (
    <Notice title="Version 2.0 is out" dismissable>
      Dismiss me with the close button.
    </Notice>
  );
}
