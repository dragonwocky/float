import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import type { ShjLanguages } from "rangi";
import { createEffect, createSignal, Show } from "solid-js";

import { paint } from "../highlight";
import type { Class } from "../types";
import Icon from "./Icon";
import IconButton from "./IconButton";

// a block of code, highlighted, with a button to copy it
export default function Code(props: {
  code: string;
  // any language rangi knows, e.g. "tsx"; none leaves it plain
  lang?: string;
  // grammars of your own, by name
  languages?: ShjLanguages;
  class?: Class;
}) {
  let $code: HTMLElement | undefined;
  const [copied, setCopied] = createSignal(false);
  createEffect(
    () => [props.code, props.lang, props.languages] as const,
    ([code, lang, languages]) => {
      const node = $code?.firstChild;
      if (node instanceof Text) return paint(node, code, { lang, languages }).clear;
    },
  );
  return (
    // the code's lines share line boxes with its background, so none is trimmed
    <div
      data-untrimmed
      class={["relative rounded-lg border border-sp-border bg-sp-raised", props.class]}
    >
      {/* focusable, so it scrolls with the keyboard */}
      <pre
        tabindex="0"
        class="overflow-x-auto rounded-[inherit] py-3 pl-4 pr-12 font-mono text-sm/6 focus-visible:-outline-offset-2 [font-feature-settings:normal]"
      >
        <code ref={(el) => ($code = el)}>{props.code}</code>
      </pre>
      <div class="absolute top-2 right-2 rounded-md bg-sp-raised">
        <IconButton
          label={copied() ? "Copied" : "Copy"}
          onClick={async () => {
            await navigator.clipboard.writeText(props.code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          <Icon>
            <Show when={copied()} fallback={<Copy />}>
              <Check />
            </Show>
          </Icon>
        </IconButton>
      </div>
      <span aria-live="polite" class="sr-only">
        {copied() ? "Copied" : ""}
      </span>
    </div>
  );
}
