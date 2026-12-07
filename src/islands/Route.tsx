import {
  createContext,
  createMemo,
  createSignal,
  onSettled,
  Show,
  type Accessor,
  type ParentProps,
} from "solid-js";

import { route } from "../router";

const [patterns, setPatterns] = createSignal<URLPattern[]>([]),
  Parameters = createContext<Accessor<Record<string, string | undefined> | undefined>>();

export default function Route(props: ParentProps<{ pattern: URLPatternInput | "*" }>) {
  if (props.pattern === "*") {
    const fallback = createMemo(() => patterns().every((pattern) => !pattern.test(route())));
    return <Show when={fallback()}>{props.children}</Show>;
  }

  const pattern = new URLPattern(props.pattern),
    match = createMemo(() => pattern.test(route())),
    params = createMemo(() => pattern.exec(route())?.pathname.groups);

  onSettled(() => {
    setPatterns((patterns) => [...patterns, pattern]);
    return () => setPatterns((patterns) => patterns.filter((p) => p !== pattern));
  });

  return (
    <Show when={match()}>
      <Parameters value={params}>{props.children}</Parameters>
    </Show>
  );
}

export { Parameters };
