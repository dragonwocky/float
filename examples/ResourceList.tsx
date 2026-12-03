import FolderKanban from "@lucide/solid/icons/folder-kanban";
import Plus from "@lucide/solid/icons/plus";
import { createMemo, createSignal, For, Loading } from "solid-js";
import Badge from "sparks/Badge";
import Button from "sparks/Button";
import Icon from "sparks/Icon";
import List, { Empty } from "sparks/List";
import Row from "sparks/Row";
import Search from "sparks/Search";
import Skeleton from "sparks/Skeleton";
import Stack from "sparks/Stack";
import Title from "sparks/Title";

type Project = { slug: string; name: string; status: "Running" | "Stopped"; services: number };

// stands in for your api
const load = () =>
  new Promise<Project[]>((done) =>
    setTimeout(
      () =>
        done([
          { slug: "website", name: "Website", status: "Running", services: 3 },
          { slug: "billing", name: "Billing", status: "Running", services: 5 },
          { slug: "archive", name: "Archive", status: "Stopped", services: 1 },
        ]),
      1500,
    ),
  );

function Projects(props: { projects: Project[] }) {
  return (
    <List>
      <For each={props.projects} fallback={<Empty>No projects match.</Empty>}>
        {(project) => (
          <Row
            href={`/projects/${project.slug}`}
            icon={<FolderKanban />}
            meta={
              <>
                {project.services} {project.services === 1 ? "service" : "services"}
                <Badge tone={project.status === "Running" ? "success" : "neutral"}>
                  {project.status}
                </Badge>
              </>
            }
          >
            {project.name}
          </Row>
        )}
      </For>
    </List>
  );
}

export default function ResourceList() {
  const [query, setQuery] = createSignal(""),
    projects = createMemo(load),
    shown = createMemo(() =>
      projects().filter((project) => project.name.toLowerCase().includes(query().toLowerCase())),
    );
  return (
    <div>
      <Title title="Projects">
        <Button accent>
          <Icon>
            <Plus />
          </Icon>
          New project
        </Button>
      </Title>
      <Stack>
        <Search
          label="Search projects"
          placeholder="Search projects"
          value={query()}
          setValue={setQuery}
        />
        {/* while they load, the same list with stand-ins draws its own skeleton */}
        <Loading
          fallback={
            <Skeleton>
              <Projects
                projects={["Loading", "Loading a project", "Loading"].map((name) => ({
                  slug: name,
                  name,
                  status: "Running",
                  services: 0,
                }))}
              />
            </Skeleton>
          }
        >
          <Projects projects={shown()} />
        </Loading>
      </Stack>
    </div>
  );
}
