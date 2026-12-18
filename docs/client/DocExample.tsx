import { Code, Tabs } from "@dragonwocky/float";
import { dynamic } from "@solidjs/web";
import { Show } from "solid-js";

import type { Example as ExampleType } from "./docs";

// an example as it renders, and the code that renders it
export default function Example(props: { example: ExampleType }) {
  const Preview = dynamic(() => props.example.render);
  return (
    // without a preview, e.g. the shell's own, its code alone
    <Show when={props.example.render} fallback={<Code value={props.example.source} lang="tsx" />}>
      <Tabs
        label={props.example.title}
        tabs={[
          {
            id: "preview",
            label: "Preview",
            content: () => (
              // stands for the page, not a Surface, so cards in examples keep their borders; a
              // canvas fills it to its edges, as it would a page. clipped, not hidden, which would
              // take the snapping of Sections in it away from the page
              <div
                class={[
                  "@container overflow-clip rounded-lg border border-fl-border bg-fl-canvas",
                  props.example.dir !== "Canvas" && "p-6 sm:p-10",
                ]}
              >
                <Preview />
              </div>
            ),
          },
          {
            id: "code",
            label: "Code",
            content: () => <Code value={props.example.source} lang="tsx" />,
          },
        ]}
      />
    </Show>
  );
}
