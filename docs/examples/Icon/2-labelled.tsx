import { Icon, Text } from "@dragonwocky/float";
import { LockIcon } from "@solar-icons/solid-v2/bold/lock";

export default function Labelled() {
  return (
    <Text>
      quarterly-report.pdf{" "}
      <Icon label="Private">
        <LockIcon />
      </Icon>
    </Text>
  );
}
