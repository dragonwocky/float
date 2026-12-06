import Lock from "@lucide/solid/icons/lock";
import { Icon, Text } from "sparks";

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
