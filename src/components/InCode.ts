import { createContext } from "solid-js";

// within an Editor's frame, or a Code's, as an EditorView is, so what's there is drawn without its own
const InCode = createContext(false);

export default InCode;
