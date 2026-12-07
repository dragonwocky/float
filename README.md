# sparks

sparks is for building web apps that feel considered without a designer in the room. Its components take content and meaning, not styles: you say which fields belong together, which button is the main action, which notice is a warning, and sparks decides the spacing, type, colour and motion, the same way every time. Pages come out calm and consistent, from the first screen to the fiftieth.

It leans on the browser rather than working around it. Each component is the platform's own element (`<dialog>`, popovers, `<select>`, `<table>`), so the keyboard, screen readers and the back button work as people expect, and newer features fall back to the browser's defaults where they're missing.

It's written for Solid and Tailwind, and ships its source, so your app compiles only what it uses.

## Install

sparks ships its source, so your app compiles it, with Solid 2, Tailwind 4 and Vite. It's published as
`@dragonwocky/sparks`; install it as `sparks`, the name its imports use:

```sh
pnpm add sparks@npm:@dragonwocky/sparks
```

Or from git, by tag:

```sh
pnpm add sparks@github:dragonwocky/sparks#semver:^0.1.0
```

Import its styles in your CSS, in place of Tailwind's own import:

```css
@import "sparks/index.css";
```

Then import each component from its own path:

```tsx
import Button from "sparks/Button";
import Stack from "sparks/Stack";
import Text from "sparks/Text";

<Stack>
  <Text>Ready to publish?</Text>
  <Button accent>Publish</Button>
</Stack>;
```

## Theming

Every colour is worked out from two, which you can set after importing sparks:

```css
:root {
  --sp-base: var(--color-stone-500);
  --sp-accent: var(--color-indigo-500);
}
```

## Docs

The docs are built from sparks itself: every component's examples, props, the rules it enforces and how it works with a keyboard and screen reader, the utilities they're built on, and a theming page.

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
