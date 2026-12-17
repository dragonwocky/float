import { createContext } from "solid-js";

// as a child of a Viewer or an Editor, which draws it on a tab, or in the content of one, so it's
// drawn without a frame of its own
const InViewer = createContext<"child" | "content" | false>(false);

export default InViewer;
