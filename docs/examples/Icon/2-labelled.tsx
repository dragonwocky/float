import { Icon, Text } from "@dragonwocky/sparks";
import Lock from "@lucide/solid/icons/lock";

export default function Labelled() {
  return (
    <Text>
      quarterly-report.pdf{" "}
      <Icon label="Private">
        <Lock />
      </Icon>
    </Text>
  );
}
