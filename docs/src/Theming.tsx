import { createMemo, createSignal, For } from "solid-js";
import Badge from "sparks/Badge";
import Button from "sparks/Button";
import Code from "sparks/Code";
import Heading from "sparks/Heading";
import { inputClass } from "sparks/Input";
import Label from "sparks/Label";
import Stack, { Inline } from "sparks/Stack";
import Table from "sparks/Table";
import Text from "sparks/Text";
import { dark } from "sparks/theme";
import Title from "sparks/Title";

import { contrast, type Rgb } from "./contrast";

// full class names, so tailwind generates them
const surfaces = {
    canvas: "bg-sp-canvas",
    surface: "bg-sp-surface",
    raised: "bg-sp-raised",
    border: "bg-sp-border",
    hover: "bg-sp-hover",
    selected: "bg-sp-selected",
  },
  texts = {
    fg: "text-sp-fg",
    muted: "text-sp-muted",
    subtle: "text-sp-subtle",
    accent: "text-sp-accent",
    success: "text-sp-success",
    warning: "text-sp-warning",
    danger: "text-sp-danger",
  },
  backgrounds = { canvas: "bg-sp-canvas", surface: "bg-sp-surface", raised: "bg-sp-raised" },
  themed = ["--sp-base", "--sp-accent"];

// a canvas reads any colour as rgb
const toRgb = (colour: string): Rgb => {
    const canvas = document.createElement("canvas").getContext("2d")!;
    canvas.fillStyle = colour;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b] = canvas.getImageData(0, 0, 1, 1).data;
    return [r, g, b];
  },
  // a token's colour, as the class that uses it draws it
  classRgb = (cls: string, property: "color" | "backgroundColor") => {
    const probe = document.body.appendChild(document.createElement("span"));
    probe.className = cls;
    const colour = getComputedStyle(probe)[property];
    probe.remove();
    return toRgb(colour);
  },
  varRgb = (name: string) =>
    toRgb(getComputedStyle(document.documentElement).getPropertyValue(name)),
  hexOf = (rgb: Rgb) => `#${rgb.map((n) => n.toString(16).padStart(2, "0")).join("")}`;

// wcag's levels for 14px text
const level = (ratio: number) =>
  ratio >= 4.5
    ? { tone: "success" as const, label: "AA" }
    : ratio >= 3
      ? { tone: "warning" as const, label: "Large text only" }
      : { tone: "danger" as const, label: "Fails" };

export default function Theming() {
  const style = document.documentElement.style,
    // bumped when a colour is picked, to read them all again
    [picked, setPicked] = createSignal(0),
    rows = createMemo(() => {
      // read again when a colour is picked or the theme changes
      picked();
      dark();
      const bgs = Object.values(backgrounds).map((bg) => classRgb(bg, "backgroundColor"));
      return Object.entries(texts).map(([text, cls]) => ({
        text,
        ratios: bgs.map((bg) => contrast(classRgb(cls, "color"), bg)),
      }));
    });
  return (
    <Stack gap="section" class="max-w-4xl">
      <div>
        <Title title="Theming" />
        <Text tone="muted">
          Every colour is worked out from two: a base, which tints the neutrals, and an accent. Dark
          mode is worked out from the same two.
        </Text>
      </div>
      <section>
        <Heading level={2}>Choose your colours</Heading>
        <Stack gap="group">
          <Text>
            Set either in your CSS, after importing sparks. Any colour works: the base's lightness
            is ignored, so the neutrals stay as readable.
          </Text>
          <Code
            lang="css"
            code={`:root {\n  --sp-base: var(--color-stone-500);\n  --sp-accent: var(--color-indigo-500);\n}`}
          />
          <Text>Or try some here, on every page, until you reload.</Text>
          <Inline gap="group" align="end">
            <For each={["Base", "Accent"]}>
              {(label, i) => (
                <div>
                  <Label for={`theme-${label}`}>{label}</Label>
                  <input
                    id={`theme-${label}`}
                    type="color"
                    value={(picked(), hexOf(varRgb(themed[i()])))}
                    onInput={(event) => {
                      style.setProperty(themed[i()], event.currentTarget.value);
                      setPicked((n) => n + 1);
                    }}
                    class={[inputClass(), "w-16 h-8 p-1 cursor-pointer"]}
                  />
                </div>
              )}
            </For>
            <Button
              onClick={() => {
                themed.forEach((name) => style.removeProperty(name));
                setPicked((n) => n + 1);
              }}
            >
              Reset
            </Button>
          </Inline>
        </Stack>
      </section>
      <section>
        <Heading level={2}>Surfaces</Heading>
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-x-4 gap-y-6">
          <For each={Object.entries(surfaces)}>
            {([name, bg]) => (
              <Stack gap="related">
                <div class={["h-12 rounded-md border border-sp-border", bg]} />
                <Text size="small" tone="muted">
                  <code>sp-{name}</code>
                </Text>
              </Stack>
            )}
          </For>
        </div>
      </section>
      <section>
        <Heading level={2}>Contrast</Heading>
        <Stack gap="group">
          <Text>
            Each text colour on each background, as WCAG measures it, for the colours and theme
            you're seeing. 14px text needs 4.5; subtle text is for placeholders and disabled
            controls, which needn't pass.
          </Text>
          <Table
            caption="Contrast of text on backgrounds"
            hideCaption
            rows={rows()}
            columns={[
              {
                label: "Text",
                header: true,
                cell: (row) => (
                  <span class={texts[row.text as keyof typeof texts]}>sp-{row.text}</span>
                ),
              },
              ...Object.keys(backgrounds).map((bg, i) => ({
                label: `On sp-${bg}`,
                cell: (row: ReturnType<typeof rows>[number]) => (
                  <Inline gap="related">
                    <span class="tabular-nums">{row.ratios[i].toFixed(1)}</span>
                    <Badge tone={level(row.ratios[i]).tone}>{level(row.ratios[i]).label}</Badge>
                  </Inline>
                ),
              })),
            ]}
          />
        </Stack>
      </section>
      <section>
        <Heading level={2}>Dark mode</Heading>
        <Stack gap="group">
          <Text>
            sparks follows the device's setting until it's toggled, with the Sidebar's button,{" "}
            <code>⇧⌘L</code>, or <code>toggleScheme()</code>; the choice is kept in localStorage as{" "}
            <code>sp-color-scheme</code>. It adds <code>.dark</code> to the root, so your own styles
            can use Tailwind's <code>dark:</code> variant.
          </Text>
          <Code lang="ts" code={`import { dark, toggleScheme } from "sparks/theme";`} />
        </Stack>
      </section>
    </Stack>
  );
}
