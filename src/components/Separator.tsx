import { useContext } from "solid-js";

import type { Class } from "../types";
import { InMenuList } from "./InMenu";

// a line across, between groups of things, e.g. of a Menu's items, where it runs edge to edge
export default function Separator(props: { class?: Class }) {
  const item = useContext(InMenuList);
  return <hr class={["border-fl-border", item && "my-1.5 -mx-(--fl-list-pad)", props.class]} />;
}
