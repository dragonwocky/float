import type { ParentProps } from "solid-js";

// a link in text; one that leaves the site opens where the browser chooses, as any link does
export default function Link(props: ParentProps<{ href: string }>) {
  return (
    <a
      href={props.href}
      data-bone="text"
      class={[
        "text-sp-accent underline underline-offset-2 decoration-1 decoration-sp-accent/40",
        "hover:decoration-sp-accent hover:decoration-2",
      ]}
    >
      {props.children}
    </a>
  );
}
