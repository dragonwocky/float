import Eye from "@lucide/solid/icons/eye";
import EyeOff from "@lucide/solid/icons/eye-off";
import { createSignal, Show } from "solid-js";

import Button from "./components/Button";
import Icon from "./components/Icon";
import { useLocale } from "./locale";

// as many dots whatever the value, so its length isn't given away
const MASK = "••••••••";

// whether a Secret's shown: its own, or as its revealed prop says, e.g. a reveal-all button's
const createReveal = (props: {
  revealed?: boolean;
  setRevealed?: (revealed: boolean) => void;
  revealable?: boolean;
}) => {
  const [own, setOwn] = createSignal(false),
    revealed = () => props.revealed ?? own();
  return {
    revealed,
    // without a setter, a revealed prop decides alone, so there's no button to press
    toggles: () =>
      props.revealable !== false && (props.revealed === undefined || !!props.setRevealed),
    toggle: () => {
      const next = !revealed();
      setOwn(next);
      props.setRevealed?.(next);
    },
  };
};

function RevealButton(props: { label: string; revealed: boolean; onClick: () => void }) {
  const words = useLocale();
  return (
    <Button
      size="small"
      label={(props.revealed ? words.hide : words.reveal)(props.label)}
      pressed={props.revealed}
      onClick={() => props.onClick()}
    >
      <Icon>
        <Show when={props.revealed} fallback={<Eye />}>
          <EyeOff />
        </Show>
      </Icon>
    </Button>
  );
}

export { createReveal, MASK, RevealButton };
