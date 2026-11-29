import type { JSX } from "@solidjs/web";

type Tone = "neutral" | "accent" | "success" | "warning" | "danger";

const tones: Record<Tone, string> = {
  neutral: "bg-sp-subtle",
  accent: "bg-sp-accent",
  success: "bg-sp-success",
  warning: "bg-sp-warning",
  danger: "bg-sp-danger",
};

// without a label it's decorative, so pair it with visible text
export default function StatusDot(props: {
  tone: Tone;
  label?: string;
  class?: JSX.ElementAttributes<HTMLElement>["class"];
}) {
  return (
    <span
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
      title={props.label}
      class={["inline-block shrink-0 size-2 rounded-full", tones[props.tone], props.class]}
    />
  );
}

export { type Tone };
