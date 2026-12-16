import { Progress } from "@dragonwocky/float";

// before it's known how long it'll take, a short bar slides across
export default function Unknown() {
  return <Progress label="Preparing export" hint="This can take a few minutes." class="max-w-sm" />;
}
