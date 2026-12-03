import { dynamic } from "@solidjs/web";
import Code from "sparks/Code";
import Tabs from "sparks/Tabs";

import type { Example as ExampleType } from "./docs";

// an example as it renders, and the code that renders it
export default function Example(props: { example: ExampleType }) {
  const Preview = dynamic(() => props.example.render);
  return (
    <Tabs
      label={props.example.title}
      tabs={[
        {
          id: "preview",
          label: "Preview",
          content: () => (
            <div class="@container rounded-lg border border-sp-border bg-sp-canvas p-6 sm:p-10">
              <Preview />
            </div>
          ),
        },
        {
          id: "code",
          label: "Code",
          content: () => <Code code={props.example.source} lang="tsx" />,
        },
      ]}
    />
  );
}
