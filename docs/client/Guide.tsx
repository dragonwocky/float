import { Bulleted, Heading, Notice, Stack, Text } from "@dragonwocky/float";
import { dynamic } from "@solidjs/web";
import { For, Show } from "solid-js";

import { slug } from "./commands";
import { ExampleSection } from "./DocExample";
import { examples } from "./docs";
import Prose from "./Prose";
import type { Topic } from "./topics";

// a block of a guide's text, split at blank lines: "## " a section, "### " a part of one, "- "
// lines a list, "> " a note, and anything else a paragraph
function Block(props: { text: string }) {
  const text = props.text;
  if (text.startsWith("> "))
    return (
      <Notice>
        <Prose text={text.slice(2)} />
      </Notice>
    );
  if (text.startsWith("- "))
    return (
      <Bulleted>
        {text.split("\n").map((item) => (
          <Prose text={item.replace(/^- /, "")} />
        ))}
      </Bulleted>
    );
  return (
    <Text>
      <Prose text={text} />
    </Text>
  );
}

// its text's sections, each part of one with what's under its heading
const sectionsOf = (text: string) => {
  const sections: { title?: string; parts: { title?: string; blocks: string[] }[] }[] = [
    { parts: [{ blocks: [] }] },
  ];
  for (const block of text.split("\n\n")) {
    if (block.startsWith("## ")) sections.push({ title: block.slice(3), parts: [{ blocks: [] }] });
    else if (block.startsWith("### "))
      sections.at(-1)!.parts.push({ title: block.slice(4), blocks: [] });
    else sections.at(-1)!.parts.at(-1)!.blocks.push(block);
  }
  return sections;
};

// a guide as text: its sections, under their headings
function GuideText(props: { text: string }) {
  return (
    <For each={sectionsOf(props.text)}>
      {(section) => (
        <section>
          <Stack gap="group">
            <Show when={section.title}>
              <Heading level={2} id={slug(section.title!)}>
                {section.title}
              </Heading>
            </Show>
            <For each={section.parts.filter((part) => part.title || part.blocks.length)}>
              {(part) => (
                <Stack>
                  <Show when={part.title}>
                    <Heading level={3}>{part.title}</Heading>
                  </Show>
                  <For each={part.blocks}>{(block) => <Block text={block} />}</For>
                </Stack>
              )}
            </For>
          </Stack>
        </section>
      )}
    </For>
  );
}

// a topic's guide, its own component or its text; then its examples, simple to complex, and where
// to go next
export default function Guide(props: { topic: Topic }) {
  const guide = props.topic.guide,
    all = () => examples(`quick-start/${slug(props.topic.name)}`),
    Own = typeof guide === "string" ? undefined : dynamic(() => guide);
  return (
    <Stack gap="section">
      {Own ? <Own /> : <GuideText text={guide as string} />}
      <Show when={!props.topic.inline && all().length}>
        <section>
          <Stack gap="section">
            <Heading level={2} id="examples">
              Examples
            </Heading>
            <For each={all()}>{(example) => <ExampleSection example={example} />}</For>
          </Stack>
        </section>
      </Show>
      <Show when={props.topic.next.length}>
        <section>
          <Stack gap="related">
            <Heading level={2} id="next-steps">
              Next steps
            </Heading>
            <Block text={props.topic.next.map((step) => `- ${step}`).join("\n")} />
          </Stack>
        </section>
      </Show>
    </Stack>
  );
}
