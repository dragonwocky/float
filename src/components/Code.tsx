import { createEffect, createMemo, createSignal, For, Show, untrack } from "solid-js";

import {
  CodeBody,
  codePadding,
  createWarnings,
  fileOf,
  Frame,
  levelled,
  mono,
  paintCode,
  type CodeProps,
} from "../code";
import { createDiff, DiffLineView } from "../diff";
import { useLocale } from "../locale";
import InCode from "./InCode";
import ScrollArea from "./ScrollArea";

// a block of code, highlighted, with a button to copy it
export default function Code(
  props: CodeProps & {
    value: string;
    // when given, a button toggles an inline diff against this earlier version
    diff?: string;
  },
) {
  const words = useLocale();
  let $code: HTMLElement | undefined;
  const file = () => fileOf(props.files, props.filename),
    content = createMemo(() => !!file()?.content),
    [compared, setComparing] = createSignal(false),
    comparing = () => compared() && !content(),
    // shown as an empty line, as a pre would hide it
    trailingNewline = () => props.value.endsWith("\n"),
    warnings = createWarnings(
      () => props.value,
      () => [...levelled(props)],
    ),
    // a trailing newline adds no line to a pre
    currentLines = createMemo(
      () => props.value.replace(/\n$/, "").split("\n").length + Number(trailingNewline()),
    ),
    shown = createDiff({
      before: () => props.diff,
      after: () => props.value,
      active: comparing,
      marks: () => props.marks,
    }),
    lines = createMemo(() => (comparing() ? shown.lines() : currentLines()));
  createEffect(
    () =>
      [
        comparing(),
        props.value,
        warnings.warnings(),
        props.lang,
        props.languages,
        props.marks,
        content(),
      ] as const,
    ([isComparing, code, found, lang, languages, marks, content]) => {
      if (isComparing || content) return;
      const node = $code?.firstChild;
      if (!(node instanceof Text)) return;
      // no dots, as it's read and copied rather than indented
      const painted = paintCode(node, code, {
        lang,
        languages,
        marks,
        warnings: found,
        dots: false,
      });
      warnings.setRanges(painted.ranges);
      return painted.clear;
    },
  );
  return (
    <Frame
      files={props.files}
      filename={props.filename}
      setFilename={props.setFilename}
      class={props.class}
      // what's shown: each line marked kept, removed or added, as a unified diff's are
      copyText={
        comparing()
          ? (shown
              .changes()
              ?.map((line) => `${line.sign}${line.text}`)
              .join("\n") ?? props.value)
          : // what's drawn in place of the code may have no text of its own
            content() && !props.value
            ? undefined
            : props.value
      }
      comparing={comparing()}
      onCompare={
        props.diff === undefined || content() ? undefined : () => setComparing((value) => !value)
      }
    >
      {(copy) => (
        // by name, as its files are new objects each time they're read
        <Show
          when={content() && props.filename}
          keyed
          fallback={
            <CodeBody
              lineNumbers={props.lineNumbers}
              lines={lines()}
              // in the version each line is from, so a removed line and the one added in its place share one
              numbers={comparing() ? shown.changes()?.map((line) => line.index + 1) : undefined}
              warnings={warnings}
              comparing={comparing()}
              copy={copy}
            >
              <Show
                when={!comparing()}
                fallback={
                  <ScrollArea
                    orientation="horizontal"
                    tabindex="0"
                    class="rounded-[inherit]"
                    data-code
                    viewport="focus-visible:outline-none"
                  >
                    <pre class={[mono, codePadding(props)]}>
                      <For
                        each={shown.rows()}
                        fallback={<span class="text-fl-muted">{words.tooMuchChanged}</span>}
                      >
                        {(row) => (
                          <DiffLineView
                            line={row.line}
                            lang={props.lang}
                            languages={props.languages}
                            marks={row.marks}
                          />
                        )}
                      </For>
                    </pre>
                  </ScrollArea>
                }
              >
                {/* focusable, so it scrolls with the keyboard */}
                <ScrollArea
                  orientation="horizontal"
                  tabindex="0"
                  aria-describedby={warnings.warnings().length ? warnings.hint : undefined}
                  onScroll={warnings.hide}
                  class="rounded-[inherit]"
                  data-code
                  viewport="focus-visible:outline-none"
                >
                  <pre
                    onPointerMove={(event) =>
                      warnings.sync(warnings.underPointer(event.clientX, event.clientY))
                    }
                    onPointerLeave={warnings.hideSoon}
                    class={[mono, codePadding(props)]}
                  >
                    <code
                      ref={(el) => ($code = el)}
                      class={
                        trailingNewline()
                        && "after:block after:h-6 after:select-none after:content-['']"
                      }
                    >
                      {props.value}
                    </code>
                  </pre>
                </ScrollArea>
              </Show>
            </CodeBody>
          }
        >
          <InCode value={true}>{untrack(() => file()?.content?.())}</InCode>
        </Show>
      )}
    </Frame>
  );
}
