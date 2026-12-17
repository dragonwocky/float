import { Badge, Icon, Stack } from "@dragonwocky/float";
import { GitBranchIcon } from "@solar-icons/solid-v2/bold/git-branch";
import { GlobeIcon } from "@solar-icons/solid-v2/bold/globe";
import { LockIcon } from "@solar-icons/solid-v2/bold/lock";

// an Icon says its kind at a glance, sized to the badge's text
export default function WithIcons() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Badge>
        <Icon>
          <GitBranchIcon />
        </Icon>
        main
      </Badge>
      <Badge>
        <Icon>
          <GlobeIcon />
        </Icon>
        Public
      </Badge>
      <Badge>
        <Icon>
          <LockIcon />
        </Icon>
        Private
      </Badge>
    </Stack>
  );
}
