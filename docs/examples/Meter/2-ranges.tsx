import { Meter, Stack } from "@dragonwocky/float";

// less is better here: under 60% is green, under 85% yellow, then red
export default function Ranges() {
  return (
    <Stack gap="group" class="max-w-sm">
      <Meter label="Memory" value={42} low={60} high={85} optimum={0} />
      <Meter label="CPU" value={71} low={60} high={85} optimum={0} />
      <Meter label="Disk" value={93} low={60} high={85} optimum={0} hint="Nearly full." />
    </Stack>
  );
}
