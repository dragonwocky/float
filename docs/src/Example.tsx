import { dynamic } from "@solidjs/web";
import { Show } from "solid-js";
import Code from "sparks/Code";
import Tabs from "sparks/Tabs";
import Text from "sparks/Text";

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
              <Show
                when={props.example.render}
                fallback={
                  <Text tone="muted">
                    You're looking at it: this site's shell has one, and a second would clash.
                  </Text>
                }
              >
                <Preview />
              </Show>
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
