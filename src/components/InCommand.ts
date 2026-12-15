import { createContext } from "solid-js";

import type { PaletteItem } from "./Palette";

// a Command around a Palette: told what's run, to close, and so the Palette focuses as it opens
const InCommand = createContext<((item: PaletteItem) => void) | null>(null);

export default InCommand;
