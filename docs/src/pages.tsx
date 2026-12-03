import LayoutTemplate from "@lucide/solid/icons/layout-template";
import Palette from "@lucide/solid/icons/palette";
import Rocket from "@lucide/solid/icons/rocket";
import Shapes from "@lucide/solid/icons/shapes";
import type { JSX } from "@solidjs/web";

// the sections in the sidebar
const pages: { label: string; href: string; icon: () => JSX.Element }[] = [
  { label: "Getting started", href: "/", icon: () => <Rocket /> },
  { label: "Theming", href: "/theming", icon: () => <Palette /> },
  { label: "Components", href: "/components", icon: () => <Shapes /> },
  { label: "Blocks", href: "/blocks", icon: () => <LayoutTemplate /> },
];

export { pages };
