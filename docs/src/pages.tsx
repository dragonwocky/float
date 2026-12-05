import LayoutTemplate from "@lucide/solid/icons/layout-template";
import Palette from "@lucide/solid/icons/palette";
import Rocket from "@lucide/solid/icons/rocket";
import type { JSX } from "@solidjs/web";

// the pages at the top of the sidebar
const pages: { label: string; href: string; icon: () => JSX.Element }[] = [
    { label: "Getting started", href: "/", icon: () => <Rocket /> },
    { label: "Theming", href: "/theming", icon: () => <Palette /> },
  ],
  examplesIcon = () => <LayoutTemplate />;

// a group's page, which its components are under, e.g. /forms/Input
const groupSlug = (group: string) => group.toLowerCase().replaceAll(" ", "-");

export { examplesIcon, groupSlug, pages };
