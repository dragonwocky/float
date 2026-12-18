import type { JSX } from "@solidjs/web";
import type { ParentProps } from "solid-js";

import type { Class } from "../types";

// a box kept to a ratio of width to height as it's resized, e.g. 16 / 9 for a video; what's in
// it fills it, so a picture is cropped to it rather than stretched
export default function AspectRatio(
  props: ParentProps<{
    /** What fills it, e.g. an `img`. */
    children?: JSX.Element;
    /** Its width over its height, e.g. `16 / 9`, or `1` for a square. */
    ratio: number;
    /** Its width and corners, e.g. `w-64 rounded-lg`. */
    class?: Class;
  }>,
) {
  return (
    <div
      data-bone
      style={{ "aspect-ratio": `${props.ratio}` }}
      class={[
        "relative overflow-clip",
        "*:absolute *:inset-0 *:size-full [&>:is(img,video)]:object-cover",
        props.class,
      ]}
    >
      {props.children}
    </div>
  );
}
