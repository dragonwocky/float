import { dynamic } from "@solidjs/web";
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
          // shortcut: plain until Code exists
          content: () => (
            <pre class="overflow-auto rounded-lg border border-sp-border bg-sp-raised p-4 font-mono text-sm">
              {props.example.source}
            </pre>
          ),
        },
      ]}
    />
  );
}
