import { Button, EmptyState, Icon, Surface } from "@dragonwocky/float";
import FolderPlus from "@lucide/solid/icons/folder-plus";
import Plus from "@lucide/solid/icons/plus";

export default function NoProjects() {
  return (
    <Surface>
      <EmptyState
        title="No projects yet"
        icon={<FolderPlus />}
        actions={
          <>
            <Button variant="accent">
              <Icon>
                <Plus />
              </Icon>
              New project
            </Button>
            <Button variant="secondary" href="#emptystate">
              Import
            </Button>
          </>
        }
      >
        A project holds a site's services, domains and deploys. Make one to get started.
      </EmptyState>
    </Surface>
  );
}
