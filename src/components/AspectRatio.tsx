import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// a box kept to a ratio of width to height as it's resized, e.g. 16 / 9 for a video; what's in
// it fills it, so a picture is cropped to it rather than stretched
export default function AspectRatio(props: ParentProps<{ ratio: number; class?: Class }>) {
  return (
    <div
      data-bone
      style={{ "aspect-ratio": `${props.ratio}` }}
      class={[
        "relative overflow-hidden",
        "*:absolute *:inset-0 *:size-full [&>:is(img,video)]:object-cover",
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}
