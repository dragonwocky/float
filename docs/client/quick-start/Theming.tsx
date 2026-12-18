import {
  Button,
  ControlGroup,
  Code,
  Heading,
  Link,
  Stack,
  Surface,
  Text,
  getTheme,
  Icon,
  theme,
  setTheme,
  Dot,
  Input,
} from "@dragonwocky/float";
import { DisplayIcon } from "@solar-icons/solid-v2/bold/display";
import { MoonIcon } from "@solar-icons/solid-v2/bold/moon";
import { SunIcon } from "@solar-icons/solid-v2/bold/sun";
import { RestartIcon } from "@solar-icons/solid-v2/linear/restart";
import { createMemo, createSignal, For, onSettled, Show } from "solid-js";

type RGB = [number, number, number];

// every colour token, as --fl-*, in the groups they're used in; not --color-fl-*, which tailwind
// only emits when a class uses them
const tokens = {
  Surfaces: ["canvas", "surface", "raised", "header"],
  Fills: ["hover", "selected", "tint", "tint-hover"],
  Text: ["fg", "muted", "subtle", "on-tint", "on-accent"],
  "Base, accent and lines": ["base", "accent", "accent-legible", "border", "control", "scrim"],
  "Info and success": ["info", "success", "success-fill"],
  "Warning and danger": ["warning", "warning-fill", "danger", "danger-fill"],
};

// full class names, so tailwind generates them; keyed by token, as a swatch shows its contrast
const texts = {
    fg: "text-fl-fg",
    muted: "text-fl-muted",
    subtle: "text-fl-subtle",
    "accent-legible": "text-fl-accent",
    info: "text-fl-info",
    success: "text-fl-success",
    warning: "text-fl-warning",
    danger: "text-fl-danger",
  },
  backgrounds = { canvas: "bg-fl-canvas", surface: "bg-fl-surface", raised: "bg-fl-raised" },
  themed = ["--fl-base", "--fl-accent"],
  // the swatches that pick a colour: each one's index in themed
  pickers: Record<string, number> = { base: 0, accent: 1 };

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
  // with its opacity, read from a cleared pixel
  rgbaOf = (colour: string) => {
    pixel.clearRect(0, 0, 1, 1);
    toRgb(colour);
    return [...pixel.getImageData(0, 0, 1, 1).data];
  },
  // as the page draws it, as a canvas can't read a colour worked out from another, e.g. the base
  varRgb = (name: string) => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.color = `var(${name})`;
    const rgb = toRgb(getComputedStyle(probe).color);
    probe.remove();
    return rgb;
  },
  // as hex, with its opacity if it's see-through, e.g. "#ffffff at 2%"
  hexOf = (rgb: RGB) => `#${rgb.map((n) => n.toString(16).padStart(2, "0")).join("")}`;

// srgb, 0 to 255 a channel, as oklch, by björn ottosson's oklab: rounded for reading, e.g.
// "oklch(0.62 0.214 260)", with its opacity if it's see-through. worked out here, as the
// browser's own oklch(from …) loses a mixed colour's hue
const oklchOf = ([r, g, b, alpha]: number[]) => {
  const [lr, lg, lb] = [r, g, b].map(channel),
    l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb),
    m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb),
    s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb),
    lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    chroma = +Math.hypot(a, bb).toFixed(3),
    // a grey has none, as css writes it
    hue = chroma ? Math.round(((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360) : "none",
    see = alpha < 255 ? ` / ${Math.round((alpha / 255) * 100)}%` : "";
  return `oklch(${+lightness.toFixed(2)} ${chroma} ${hue}${see})`;
};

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
    swatches: Record<string, HTMLElement> = {},
    // each token's value, read again as the colours or theme change
    oklchs = createMemo(() => {
      picked();
      getTheme();
      return Object.fromEntries([
        ...Object.entries(swatches).map(([name, el]) => [
          name,
          oklchOf(rgbaOf(getComputedStyle(el).backgroundColor)),
        ]),
        // the pickers' own, as they're drawn as fields
        ...Object.entries(pickers).map(([name, i]) => [name, oklchOf(rgbaOf(values()[i]))]),
      ]) as Record<string, string>;
    }),
    ratios = createMemo(() => {
      picked();
      getTheme();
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
    setValues((all) => all.with(themed.indexOf(name), value));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      style.setProperty(name, value);
      // a base that follows the accent is picked again with it
      if (!style.getPropertyValue("--fl-base")) readValues();
      setPicked((n) => n + 1);
    });
  };
  onSettled(() => {
    readValues();
    setPicked((n) => n + 1);
  });
  // a token's colour; base and accent's is float's colour Input, to pick one with
  const swatch = (name: string) =>
    pickers[name] === undefined ? (
      <div
        ref={(el) => (swatches[name] = el)}
        style={{ background: `var(--fl-${name})` }}
        class="size-8 shrink-0 rounded-md border border-fl-border"
      />
    ) : (
      <Input
        type="color"
        label={`Pick the ${name} colour`}
        hideLabel
        value={values()[pickers[name]]}
        setValue={(value) => pick(themed[pickers[name]], value)}
        // as small as the other swatches
        class="size-8!"
      />
    );
  return (
    <Stack gap="section">
      <Text>
        Float works out its colours for you: set one, and every surface, line and text colour
        follows, in light and dark, each kept readable.
      </Text>
      <section>
        <Stack gap="group">
          <Heading level={2}>Colours</Heading>
          <Stack>
            <Heading level={3}>Set an accent</Heading>
            <Text>
              Set <code>--fl-accent</code> in your CSS, after importing float. The neutrals are
              tinted to match.
            </Text>
            <Code lang="css" value={`:root {\n  --fl-accent: var(--color-indigo-500);\n}`} />
          </Stack>
          <Stack>
            <Heading level={3}>Set a base</Heading>
            <Text>
              Set <code>--fl-base</code> too for greys of another hue, e.g. with a warm accent,
              whose greys can look dusty. Its lightness is ignored, so the neutrals stay as
              readable.
            </Text>
            <Code lang="css" value={`:root {\n  --fl-base: var(--color-stone-500);\n}`} />
          </Stack>
          <Stack>
            <Heading level={3}>Dark mode</Heading>
            <Text>
              Dark mode is worked out from the same two, and follows the device in the stylesheet
              alone, so it's right before any script runs. Tailwind's <code>dark:</code> variant
              follows it too. Read or choose it from code with{" "}
              <Link href="/utilities/theme">theme</Link>.
            </Text>
          </Stack>
          <Stack>
            <Heading level={3}>Try it</Heading>
            <Text>
              Pick an accent or base by its swatch to try it, until you reload. Each text colour has
              a dot for its lowest contrast on any background, as WCAG measures it: 14px text needs
              4.5.
            </Text>
          </Stack>
          <Surface
            title="Tokens"
            description={<code>--fl-*</code>}
            pad="loose"
            actions={
              <>
                <Button
                  size="small"
                  label="Reset"
                  onClick={() => {
                    cancelAnimationFrame(frame);
                    themed.forEach((name) => style.removeProperty(name));
                    readValues();
                    setPicked((n) => n + 1);
                  }}
                >
                  <Icon>
                    <RestartIcon />
                  </Icon>
                </Button>
                {/* the page's theme, with the sidebar's options: tokens are only on the root */}
                <ControlGroup label="Theme">
                  <For
                    each={[
                      { value: "light" as const, label: "Light", icon: () => <SunIcon /> },
                      { value: "dark" as const, label: "Dark", icon: () => <MoonIcon /> },
                      { value: "system" as const, label: "System", icon: () => <DisplayIcon /> },
                    ]}
                  >
                    {(option) => (
                      <Button
                        variant="secondary"
                        size="small"
                        pressed={theme() === option.value}
                        onClick={() => setTheme(option.value)}
                      >
                        <Icon>{option.icon()}</Icon>
                        {option.label}
                      </Button>
                    )}
                  </For>
                </ControlGroup>
              </>
            }
          >
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
              <For each={Object.entries(tokens)}>
                {([group, names]) => (
                  <Stack gap="related">
                    <Text size="small" tone="muted">
                      {group}
                    </Text>
                    <For each={names}>
                      {(name) => {
                        // built once, so the swatch read for its value is the one on the page
                        const el = swatch(name);
                        return (
                          <div class="flex items-center gap-x-3">
                            {/* a text colour's worst contrast on any background, as a dot */}
                            <Show when={ratios()[name]} fallback={el}>
                              {(on) => (
                                <Dot
                                  tone={level(Math.min(...on())).tone}
                                  label={Object.keys(backgrounds)
                                    .map(
                                      (bg, i) =>
                                        `${on()[i].toFixed(1)} on fl-${bg}, ${level(on()[i]).label}`,
                                    )
                                    .join("; ")}
                                >
                                  {el}
                                </Dot>
                              )}
                            </Show>
                            <div class="min-w-0">
                              <Text>{name}</Text>
                              <Text size="small" tone="muted" class="font-mono">
                                {oklchs()[name]}
                              </Text>
                            </div>
                          </div>
                        );
                      }}
                    </For>
                  </Stack>
                )}
              </For>
            </div>
            <div aria-hidden="true" class="hidden">
              <For each={[...Object.entries(backgrounds), ...Object.entries(texts)]}>
                {([name, cls]) => <span ref={(el) => (probes[name] = el)} class={cls} />}
              </For>
            </div>
          </Surface>
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Motion</Heading>
          <Text>
            Transitions turn off with the device's reduced motion, or with{" "}
            <code>reduce-motion</code> on the root for a setting in your app: see{" "}
            <Link href="/utilities/motion">motion</Link>.
          </Text>
        </Stack>
      </section>
      <section>
        <Stack gap="group">
          <Heading level={2}>Language</Heading>
          <Text>
            Float's own words, e.g. Close, are in English. Translate them, and set the language of
            dates, with <Link href="/utilities/locale">locale</Link>.
          </Text>
        </Stack>
      </section>
    </Stack>
  );
}
