import {
  Badge,
  Button,
  Code,
  Heading,
  Input,
  Stack,
  Table,
  Text,
  scheme,
  Title,
} from "@dragonwocky/sparks";
import { createMemo, createSignal, For, onSettled } from "solid-js";

type RGB = [number, number, number];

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
    info: "text-sp-info",
    success: "text-sp-success",
    warning: "text-sp-warning",
    danger: "text-sp-danger",
  },
  backgrounds = { canvas: "bg-sp-canvas", surface: "bg-sp-surface", raised: "bg-sp-raised" },
  themed = ["--sp-base", "--sp-accent"];

// wcag's relative luminance of an srgb colour, 0 to 255 a channel
const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  },
  luminance = ([r, g, b]: RGB) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

// from 1, the same colour, to 21, black on white
const contrast = (a: RGB, b: RGB) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

// a canvas reads any colour as rgb; one, kept for reading back
const pixel = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!,
  toRgb = (colour: string): RGB => {
    pixel.fillStyle = colour;
    pixel.fillRect(0, 0, 1, 1);
    const [r, g, b] = pixel.getImageData(0, 0, 1, 1).data;
    return [r, g, b];
  },
  varRgb = (name: string) =>
    toRgb(getComputedStyle(document.documentElement).getPropertyValue(name)),
  hexOf = (rgb: RGB) => `#${rgb.map((n) => n.toString(16).padStart(2, "0")).join("")}`;

// wcag's levels for 14px text
const level = (ratio: number) =>
  ratio >= 4.5
    ? { tone: "success" as const, label: "AA" }
    : ratio >= 3
      ? { tone: "warning" as const, label: "Large text only" }
      : { tone: "danger" as const, label: "Fails" };

export default function Theming() {
  const style = document.documentElement.style,
    // bumped when a colour is set, to read them all again
    [picked, setPicked] = createSignal(0),
    // the pickers' values, read from the page on load and reset
    [values, setValues] = createSignal(["#000000", "#000000"]),
    readValues = () => setValues(themed.map((name) => hexOf(varRgb(name)))),
    // drawn once, hidden, so every colour is read after one style recalc
    probes: Record<string, HTMLElement> = {},
    ratios = createMemo(() => {
      picked();
      scheme();
      if (!probes.canvas) return {};
      const bgs = Object.keys(backgrounds).map((bg) =>
          toRgb(getComputedStyle(probes[bg]).backgroundColor),
        ),
        fgs = Object.keys(texts).map((text) => toRgb(getComputedStyle(probes[text]).color));
      return Object.fromEntries(
        Object.keys(texts).map((text, t) => [text, bgs.map((bg) => contrast(fgs[t], bg))]),
      ) as Record<string, number[]>;
    });
  // input fires many times a frame while dragging, but only the last colour is drawn
  let frame = 0;
  const pick = (name: string, value: string) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      style.setProperty(name, value);
      setPicked((n) => n + 1);
    });
  };
  onSettled(() => {
    readValues();
    setPicked((n) => n + 1);
  });
  return (
    <div class="max-w-4xl">
      <Title
        title="Theming"
        description="Every colour is worked out from two: a base, which tints the neutrals, and an accent. Dark mode is worked out from the same two."
      />
      <Stack gap="section">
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
            <Stack direction="horizontal" gap="group" align="end">
              <For each={["Base", "Accent"]}>
                {(label, i) => (
                  <Input
                    label={label}
                    type="color"
                    value={values()[i()]}
                    setValue={(value) => pick(themed[i()], value)}
                  />
                )}
              </For>
              <Button
                onClick={() => {
                  cancelAnimationFrame(frame);
                  themed.forEach((name) => style.removeProperty(name));
                  readValues();
                  setPicked((n) => n + 1);
                }}
              >
                Reset
              </Button>
            </Stack>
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
              you're seeing. 14px text needs 4.5, which every colour meets with any base and accent.
            </Text>
            <Table
              // the same rows throughout, so only their numbers change
              rows={Object.keys(texts) as (keyof typeof texts)[]}
              columns={[
                {
                  label: "Text",
                  header: true,
                  cell: (text) => <span class={texts[text]}>sp-{text}</span>,
                },
                ...Object.keys(backgrounds).map((bg, i) => ({
                  label: `On sp-${bg}`,
                  cell: (text: keyof typeof texts) => {
                    const ratio = () => ratios()[text]?.[i] ?? 0;
                    return (
                      <Stack direction="horizontal" gap="related">
                        <span class="tabular-nums">{ratio().toFixed(1)}</span>
                        <Badge tone={level(ratio()).tone}>{level(ratio()).label}</Badge>
                      </Stack>
                    );
                  },
                })),
              ]}
            />
            <div aria-hidden="true" class="hidden">
              <For each={[...Object.entries(backgrounds), ...Object.entries(texts)]}>
                {([name, cls]) => <span ref={(el) => (probes[name] = el)} class={cls} />}
              </For>
            </div>
          </Stack>
        </section>
        <section>
          <Heading level={2}>Dark mode</Heading>
          <Stack gap="group">
            <Text>
              sparks follows the device's scheme, in the stylesheet alone, so it's right before any
              script runs and as the device changes. Once light or dark is chosen, with the
              Sidebar's theme select, <code>⇧⌘L</code> in the Shell, or{" "}
              <code>setScheme("dark")</code>, it's kept in localStorage as{" "}
              <code>sp-color-scheme</code> and <code>.light</code> or <code>.dark</code> is added to
              the root. Your own styles can use Tailwind's <code>dark:</code> variant, which follows
              both. Choosing system removes the class, and the device's is followed again.
            </Text>
            <Code
              lang="ts"
              code={`import { scheme, schemeChoice, setScheme, toggleScheme } from "@dragonwocky/sparks";

scheme(); // "light" | "dark": the one shown
schemeChoice(); // "light" | "dark" | "system": the one chosen
setScheme("dark"); // keeps it and applies it
setScheme("system"); // follows the device's
setScheme(); // applies the one kept, as importing it does
toggleScheme(); // the other of light and dark, from the one shown`}
            />
          </Stack>
        </section>
      </Stack>
    </div>
  );
}
