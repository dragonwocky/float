# float

float is for building web apps that feel considered without a designer in the room. Its components take content and meaning, not styles: you say which fields belong together, which button is the main action, which notice is a warning, and float decides the spacing, type, colour and motion, the same way every time. Pages come out calm and consistent, from the first screen to the fiftieth.

It leans on the browser rather than working around it. Each component is the platform's own element (`<dialog>`, popovers, `<select>`, `<table>`), so the keyboard, screen readers and the back button work as people expect, and newer features fall back to the browser's defaults where they're missing.

It's written for Solid and Tailwind, and ships its source, so your app compiles only what it uses.

## Install

float ships its source, so your app compiles it, with Solid 2, Tailwind 4 and Vite. It's published as
`@dragonwocky/float`; install it as `float`, the name its imports use:

```sh
pnpm add float@npm:@dragonwocky/float
```

Or from git, by tag:

```sh
pnpm add @dragonwocky/float
```

Import its styles in your CSS, in place of Tailwind's own import:

```css
@import "@dragonwocky/float/index.css";
```

Then import each component from its own path:

```tsx
import Button from "float/Button";
import Stack from "float/Stack";
import Text from "float/Text";

<Stack>
  <Text>Ready to publish?</Text>
  <Button accent>Publish</Button>
</Stack>;
```

## Theming

Every colour is worked out from two, which you can set after importing float:

```css
:root {
  --fl-base: var(--color-stone-500);
  --fl-accent: var(--color-indigo-500);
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
pnpm lint
pnpm fmt
```
