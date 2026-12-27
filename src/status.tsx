import { DangerCircleIcon } from "@solar-icons/solid-v2/bold/danger-circle";
import { DangerTriangleIcon } from "@solar-icons/solid-v2/bold/danger-triangle";
import { InfoCircleIcon } from "@solar-icons/solid-v2/bold/info-circle";

const icons = {
  danger: () => <DangerCircleIcon />,
  warning: () => <DangerTriangleIcon />,
  info: () => <InfoCircleIcon />,
};
type Status = keyof typeof icons;

const isStatus = (tone: string | undefined): tone is Status => !!tone && tone in icons;

// lays out a line that starts with a StatusIcon
const statusLine = "flex gap-1.5";

// before a short message, so its tone isn't told by colour alone; as tall as its first line
function StatusIcon(props: { tone: Status }) {
  return (
    <span aria-hidden="true" class="flex shrink-0 items-center h-lh [&>svg]:size-[1.2cap]">
      {icons[props.tone]()}
    </span>
  );
}

export { isStatus, StatusIcon, statusLine };
