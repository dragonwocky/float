import Activity from "@lucide/solid/icons/activity";
import Compass from "@lucide/solid/icons/compass";
import Layers from "@lucide/solid/icons/layers";
import LayoutTemplate from "@lucide/solid/icons/layout-template";
import MousePointerClick from "@lucide/solid/icons/mouse-pointer-click";
import Palette from "@lucide/solid/icons/palette";
import Rocket from "@lucide/solid/icons/rocket";
import Rows3 from "@lucide/solid/icons/rows-3";
import TextCursorInput from "@lucide/solid/icons/text-cursor-input";
import Type from "@lucide/solid/icons/type";
import type { JSX } from "@solidjs/web";

import type { Doc } from "./docs";

// the pages at the top of the sidebar
const pages: { label: string; href: string; icon: () => JSX.Element }[] = [
    { label: "Getting started", href: "/", icon: () => <Rocket /> },
    { label: "Theming", href: "/theming", icon: () => <Palette /> },
  ],
  // each group's icon on the collapsed sidebar
  groupIcons: Record<Doc["group"], () => JSX.Element> = {
    "Layout and type": () => <Type />,
    Actions: () => <MousePointerClick />,
    Forms: () => <TextCursorInput />,
    Status: () => <Activity />,
    Overlays: () => <Layers />,
    Navigation: () => <Compass />,
    Content: () => <Rows3 />,
  },
  examplesIcon = () => <LayoutTemplate />;

// a group's heading on the components page
const groupId = (group: string) => group.toLowerCase().replaceAll(" ", "-");

export { examplesIcon, groupIcons, groupId, pages };
