import { Spinner } from "@dragonwocky/float";

// with nothing beside it, its label says what's loading
export default function OnItsOwn() {
  return <Spinner label="Loading projects" tone="muted" />;
}
