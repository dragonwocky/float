# sparks

A design system of Solid and Tailwind components for web apps. Each component is built on the platform's own element (`<dialog>`, popovers, `<select>`, `<table>`), and enforces the rules that keep an interface consistent: spacing by how closely things are related, type at a few sizes, corners that nest, colours that stay readable in light and dark themes.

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

The docs are built from sparks itself: every component's examples, props, the rules it enforces and how it works with a keyboard and screen reader, a theming page, and examples of whole pages to copy.

```sh
pnpm install
pnpm --dir docs dev
```

## Development

```sh
pnpm check  # types
pnpm lint
pnpm test
pnpm fmt
```
