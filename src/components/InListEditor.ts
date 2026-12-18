import { createContext } from "solid-js";

// in a ListEditor, which draws each row's <li>, with its handle
const InListEditor = createContext(false);

export default InListEditor;
