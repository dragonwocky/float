import { createContext, useContext } from "solid-js";

import { bleedClass, surfaceClass } from "../styles";

// as a child of a Viewer or an Editor, which draws it on a tab, or in the content of one, so it's
// drawn without a frame of its own
const InViewer = createContext<"child" | "content" | false>(false);

// a Table's frame, or another's drawn as one: none in a View, whose corners it has at its foot
const useTableFrame = () =>
  useContext(InViewer) === "content"
    ? { framed: true, surface: "rounded-b-(--fl-inner)", bleed: undefined }
    : { framed: false, surface: surfaceClass({ table: true }), bleed: bleedClass };

export { useTableFrame };
export default InViewer;
