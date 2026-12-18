import { Button, getTheme, Icon, toggleTheme } from "@dragonwocky/float";
import { MoonIcon } from "@solar-icons/solid-v2/bold/moon";
import { SunIcon } from "@solar-icons/solid-v2/bold/sun";

// for the whole page, kept between visits
export default function AButtonThatTogglesTheTheme() {
  return (
    <Button variant="secondary" onClick={toggleTheme}>
      <Icon>{getTheme() === "dark" ? <SunIcon /> : <MoonIcon />}</Icon>
      {getTheme() === "dark" ? "Light" : "Dark"} theme
    </Button>
  );
}
