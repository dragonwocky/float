import { createContext } from "solid-js";

// within a Code's or a CodeEditor's frame, as a file's content is, so it's drawn without its own
const InCode = createContext(false);

export default InCode;
