import Lock from "@lucide/solid/icons/lock";
import Icon from "sparks/Icon";

export default function Labelled() {
  return (
    <p class="text-sm">
      quarterly-report.pdf{" "}
      <Icon label="Private">
        <Lock />
      </Icon>
    </p>
  );
}
