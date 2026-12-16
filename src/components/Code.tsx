import { createEffect, createMemo, createSignal, For, Show } from "solid-js";

import {
  CodeFrame,
  codePadding,
  createWarnings,
  levelled,
  mono,
  paintCode,
  SPACES,
  type CodeProps,
} from "../code";
import { createDiff, DiffLineView } from "../diff";
import { dots } from "../highlight";
import { useLocale } from "../locale";
import ScrollArea from "./ScrollArea";

// the code blanked, but for dots on its runs of spaces; tabs and newlines kept, to line up
const underlay = (code: string) => {
  const out = [...code.replace(/[^\n\t]/g, " ")];
  for (const match of code.matchAll(SPACES))
    out.fill("·", match.index, match.index + match[0].length);
  return out.join("");
};
console.assert(underlay("a  b\n  c ") === " ·· \n·· ·", "dots only on runs of spaces");

// a block of code, highlighted, with a button to copy it
export default function Code(
  props: CodeProps & {
    value: string;
    // when given, a button toggles an inline diff against this earlier version
    diff?: string;
    // show an otherwise invisible empty line after a trailing newline
    showTrailingNewline?: boolean;
    // indentation and runs of spaces shown as dots, off unless true
    renderSpaces?: boolean;
  },
) {
  const words = useLocale();
  let $code: HTMLElement | undefined;
  const [comparing, setComparing] = createSignal(false),
    trailingNewline = () => !!props.showTrailingNewline && props.value.endsWith("\n"),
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
      ] as const,
    ([isComparing, code, found, lang, languages, marks]) => {
      if (isComparing) return;
      const node = $code?.firstChild;
      if (!(node instanceof Text)) return;
      // the dots are drawn under the code, not in it, so it's read and copied as written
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
    <CodeFrame
      // the code's focus outlines the whole card, not its file tabs' or copy button's
      frameClass="has-[[data-code]:focus-visible]:outline-2 -outline-offset-1 outline-fl-accent"
      {...props}
      code={props.value}
      bleed
      lines={lines()}
      // in the version each line is from, so a removed line and the one added in its place share one
      numbers={comparing() ? shown.changes()?.map((line) => line.index + 1) : undefined}
      // what's shown: each line marked kept, removed or added, as a unified diff's are
      copyText={
        comparing()
          ? shown
              .changes()
              ?.map((line) => `${line.sign}${line.text}`)
              .join("\n")
          : undefined
      }
      warnings={warnings}
      comparing={comparing()}
      onCompare={props.diff === undefined ? undefined : () => setComparing((value) => !value)}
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
            {/* the dots and the code in one grid cell, so they line up as long lines scroll */}
            <span class="grid">
              <Show when={props.renderSpaces}>
                <span
                  aria-hidden="true"
                  class="[grid-area:1/1] select-none pointer-events-none"
                  style={{ color: dots }}
                >
                  {underlay(props.value)}
                </span>
              </Show>
              <code
                ref={(el) => ($code = el)}
                class={[
                  "[grid-area:1/1]",
                  trailingNewline() && "after:block after:h-6 after:select-none after:content-['']",
                ]}
              >
                {props.value}
              </code>
            </span>
          </pre>
        </ScrollArea>
      </Show>
    </CodeFrame>
  );
}
