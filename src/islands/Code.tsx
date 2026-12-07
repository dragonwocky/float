import Check from "@lucide/solid/icons/check";
import Copy from "@lucide/solid/icons/copy";
import type { ShjLanguages } from "rangi";
import { createEffect, createSignal, Show } from "solid-js";

import { paint } from "../highlight";
import type { Class } from "../types";
import Action from "./Action";
import Icon from "./Icon";

// a block of code, highlighted, with a button to copy it
export default function Code(props: {
  code: string;
  // any language rangi knows, e.g. "tsx"; none leaves it plain
  lang?: string;
  // grammars of your own, by name
  languages?: ShjLanguages;
  // shown above the code, inside its border, as CodeEditor's is
  filename?: string;
  class?: Class;
}) {
  let $code: HTMLElement | undefined;
  // what copying did, until it's shown long enough to read
  const [copied, setCopied] = createSignal<"Copied" | "Couldn't copy">();
  let resetting: ReturnType<typeof setTimeout> | undefined;
  createEffect(
    () => [props.code, props.lang, props.languages] as const,
    ([code, lang, languages]) => {
      const node = $code?.firstChild;
      // clears the highlight before painting again
      return node instanceof Text ? paint(node, code, { lang, languages }).clear : undefined;
    },
  );
  const copy = () => (
    <Action
      label={copied() ?? "Copy"}
      onClick={async () => {
        // refused without permission, or outside https
        const done = await navigator.clipboard.writeText(props.code).then(
          () => true,
          () => false,
        );
        setCopied(done ? "Copied" : "Couldn't copy");
        clearTimeout(resetting);
        resetting = setTimeout(() => setCopied(undefined), 2000);
      }}
    >
      <Icon>
        <Show when={copied() === "Copied"} fallback={<Copy />}>
          <Check />
        </Show>
      </Icon>
    </Action>
  );
  return (
    // the code's lines share line boxes with its background, so none is trimmed
    <div
      data-untrimmed
      class={["relative rounded-lg border border-sp-border bg-sp-raised", props.class]}
    >
      {/* the copy button: in the filename's row, or over the code's corner without one */}
      <Show
        when={props.filename}
        fallback={<div class="absolute top-2 right-2 rounded-md bg-sp-raised">{copy()}</div>}
      >
        <div class="flex items-center justify-between gap-2 py-1 pl-4 pr-2 border-b border-sp-border">
          <p class="truncate font-mono text-xs text-sp-muted">{props.filename}</p>
          {copy()}
        </div>
      </Show>
      {/* focusable, so it scrolls with the keyboard */}
      <pre
        tabindex="0"
        class={[
          "overflow-x-auto rounded-[inherit] py-3 pl-4 font-mono text-sm/6 focus-visible:-outline-offset-2 [font-feature-settings:normal]",
          props.filename ? "pr-4" : "pr-12",
        ]}
      >
        <code ref={(el) => ($code = el)}>{props.code}</code>
      </pre>
      <span aria-live="polite" class="sr-only">
        {copied() ?? ""}
      </span>
    </div>
  );
}
