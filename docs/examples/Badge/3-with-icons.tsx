import { Badge, Icon, Stack } from "@dragonwocky/float";
import GitBranch from "@lucide/solid/icons/git-branch";
import Globe from "@lucide/solid/icons/globe";
import Lock from "@lucide/solid/icons/lock";

// an Icon says its kind at a glance, sized to the badge's text
export default function WithIcons() {
  return (
    <Stack orientation="horizontal" gap="related">
      <Badge>
        <Icon>
          <GitBranch />
        </Icon>
        main
      </Badge>
      <Badge>
        <Icon>
          <Globe />
        </Icon>
        Public
      </Badge>
      <Badge>
        <Icon>
          <Lock />
        </Icon>
        Private
      </Badge>
    </Stack>
  );
}
