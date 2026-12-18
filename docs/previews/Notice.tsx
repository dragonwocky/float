import { Notice } from "@dragonwocky/float";

// one, as the tones together are too small to read in a card
export default function Preview() {
  return (
    <Notice tone="warning" title="Node 20 is no longer supported" class="w-96">
      Upgrade to Node 22 before your next deploy.
    </Notice>
  );
}
