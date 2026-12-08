import { createEffect, createMemo, Show } from "solid-js";

import {
  CodeFrame,
  codePadding,
  createWarnings,
  mono,
  paintCode,
  SPACES,
  type CodeProps,
} from "../code";
import { dots } from "../highlight";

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
    code: string;
    // indentation and runs of spaces shown as dots, off unless true
    renderSpaces?: boolean;
  },
) {
  let $code: HTMLElement | undefined;
  const warnings = createWarnings(
      () => props.code,
      () => props.warnings,
    ),
    // a trailing newline adds no line to a pre
    lines = createMemo(() => props.code.replace(/\n$/, "").split("\n").length);
  createEffect(
    () => [props.code, warnings.warnings(), props.lang, props.languages, props.marks] as const,
    ([code, found, lang, languages, marks]) => {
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
    <CodeFrame {...props} lines={lines()} warnings={warnings}>
      {/* focusable, so it scrolls with the keyboard */}
      <pre
        tabindex="0"
        aria-describedby={warnings.warnings().length ? warnings.hint : undefined}
        onPointerMove={(event) =>
          warnings.sync(warnings.underPointer(event.clientX, event.clientY))
        }
        onPointerLeave={warnings.hideSoon}
        onScroll={warnings.hide}
        class={[
          "overflow-x-auto rounded-[inherit] focus-visible:-outline-offset-2",
          mono,
          codePadding(props),
        ]}
      >
        {/* the dots and the code in one grid cell, so they line up as long lines scroll */}
        <span class="grid">
          <Show when={props.renderSpaces}>
            <span
              aria-hidden="true"
              class="[grid-area:1/1] select-none pointer-events-none"
              style={{ color: dots }}
            >
              {underlay(props.code)}
            </span>
          </Show>
          <code ref={(el) => ($code = el)} class="[grid-area:1/1]">
            {props.code}
          </code>
        </span>
      </pre>
    </CodeFrame>
  );
}
