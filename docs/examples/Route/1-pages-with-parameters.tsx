import { useContext } from "solid-js";
import Route, { Parameters } from "sparks/Route";
import Text from "sparks/Text";
import Title from "sparks/Title";

function Project() {
  const params = useContext(Parameters);
  return (
    <Title
      title={`Project ${params?.()?.id}`}
      parents={[{ label: "Projects", href: "/projects" }]}
    />
  );
}

export default function PagesWithParameters() {
  return (
    <>
      <Route pattern="*">
        <Title title="Not found" />
        <Text tone="muted">There's nothing here.</Text>
      </Route>
      <Route pattern={{ pathname: "/projects{/}?" }}>
        <Title title="Projects" />
      </Route>
      <Route pattern={{ pathname: "/projects/:id{/}?" }}>
        <Project />
      </Route>
    </>
  );
}
