import { Notice } from "@dragonwocky/float";

export default function ANotice() {
  return (
    <Notice tone="warning" title="Your key expires in 3 days" class="max-w-xl">
      Make a new one in settings before then.
    </Notice>
  );
}
