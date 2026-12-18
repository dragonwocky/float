# float

Float is a layered design system for apps and docs.

## Install

Vite with Solid 2 and Tailwind 4 compiles float from source. Solar is recommended for icons.

```sh
pnpm add @dragonwocky/float solid-js @solidjs/web tailwindcss @solar-icons/solid-v2
pnpm add -D vite @solidjs/vite-plugin @tailwindcss/vite typescript
```

## Set up

Add these files, and `"type": "module"` to `package.json`. Its styles replace Tailwind's own import.
Then run `pnpm vite`.

`vite.config.ts`

```ts
import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({ plugins: [tailwindcss(), solid()] });
```

`tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "preserve",
    "jsxImportSource": "@solidjs/web",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

`src/index.css`

```css
@import "@dragonwocky/float/index.css";
```

`index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="/src/index.css" />
  </head>
  <body class="h-dvh">
    <div id="root" class="h-full"></div>
    <script type="module" src="/src/index.tsx"></script>
  </body>
</html>
```

`src/index.tsx`

```tsx
import { Page, Route, Shell, Sidebar, SidebarItem, Title } from "@dragonwocky/float";
import House from "@solar-icons/solid-v2/icons/house";
import { render } from "@solidjs/web";

render(
  () => (
    <Shell>
      <Sidebar>
        <SidebarItem label="Home" href="/">
          <House />
        </SidebarItem>
      </Sidebar>
      <Page>
        <Route pattern={{ pathname: "/" }}>
          <Title title="Home" />
        </Route>
      </Page>
    </Shell>
  ),
  document.querySelector("#root")!,
);
```

## Build with it

Space with Stack, set type with Text and Heading, and group with Surface. Keep `class` to size and
position. Wrap anything in a Skeleton to show it loading.

## Theming

Every colour is worked out from an accent, which you can set after importing float. The neutrals are tinted to match, unless you set a base for them too:

```css
:root {
  --fl-accent: var(--color-indigo-500);
  --fl-base: var(--color-stone-500);
}
```

## Docs

The docs are built from float itself: every component's examples, props, the rules it enforces and how it works with a keyboard and screen reader, the utilities they're built on, and a theming page.

```sh
pnpm install
pnpm --dir docs dev
```

## Development

```sh
pnpm check  # types
pnpm test
pnpm lint
pnpm fmt
```
