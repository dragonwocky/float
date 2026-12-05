import Lock from "@lucide/solid/icons/lock";
import Icon from "sparks/Icon";
import Text from "sparks/Text";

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
