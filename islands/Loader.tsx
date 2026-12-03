import { onSettled } from "solid-js";

import { duration } from "../router";
import type { Class } from "../types";

export default function Loader(props: { class?: Class }) {
  let $loader: HTMLDivElement | undefined,
    width: Animation | null = null,
    opacity: Animation | null = null;

  const unLoad = async () => {
      await width?.finished.then(() => width?.cancel()).catch(() => {});
      await opacity?.finished.then(() => opacity?.cancel()).catch(() => {});
    },
    onLoad = async () => {
      await unLoad();
      width =
        $loader?.animate([{ width: "0%" }, { width: "100%" }], {
          duration: duration(200),
          easing: "ease-in-out",
          fill: "forwards",
        }) ?? null;
      width?.finished.then(async () => {
        opacity =
          $loader?.animate(
            [
              { opacity: 1, width: "100%" },
              { opacity: 0, width: "100%" },
            ],
            {
              duration: duration(250),
              easing: "ease-in-out",
              fill: "forwards",
            },
          ) ?? null;
      });
    };

  onSettled(() => {
    addEventListener("popstate", onLoad);
    return () => removeEventListener("popstate", onLoad);
  });

  return (
    // decorative: pages announce themselves with their title and loading states
    <div
      ref={(el) => ($loader = el)}
      aria-hidden="true"
      class={["fixed z-100 w-0 h-0.5 inset-0 bg-sp-accent", props.class]}
    ></div>
  );
}
