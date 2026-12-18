import type { JSX } from "@solidjs/web";
import { children, Show, type ParentProps } from "solid-js";

import { useLocale } from "../locale";
import type { Class } from "../types";

// what's put in it is drawn as its own skeleton, so give it the components the content
// will be in, with stand-in text as long as what's expected. empty, it's a block sized by class
export default function Skeleton(
  props: ParentProps<{
    /**
     * The components the content will be in, with stand-in text about as long as what's expected.
     */
    children?: JSX.Element;
    /** Without children, sizes a plain block, for what isn't a component. */
    class?: Class;
  }>,
) {
  const words = useLocale();
  const content = children(() => props.children);
  return (
    <Show
      when={content()}
      fallback={
        <div data-skeleton aria-hidden="true" class="contents">
          <div data-bone class={["max-w-full rounded-md", props.class]} />
        </div>
      }
    >
      <div class={props.class}>
        <progress aria-label={words.loading} class="sr-only" />
        <div data-skeleton inert aria-hidden="true" class="contents">
          {content()}
        </div>
      </div>
    </Show>
  );
}
