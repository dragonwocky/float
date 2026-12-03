import { createSignal } from "solid-js";

const [dark, setDark] = createSignal(false),
  getScheme = () => {
    const user = localStorage.getItem("sp-color-scheme"),
      device = matchMedia("(prefers-color-scheme: dark)").matches,
      dark = user === "dark" || (user !== "light" && device);
    setDark(dark);
    document.documentElement.classList.toggle("dark", dark);
    return dark;
  },
  setScheme = (dark: boolean) => {
    localStorage.setItem("sp-color-scheme", dark ? "dark" : "light");
    getScheme();
  },
  toggleScheme = () => setScheme(!getScheme());

// on import, so pages without the sidebar get it too
getScheme();

export { dark, getScheme, toggleScheme };
