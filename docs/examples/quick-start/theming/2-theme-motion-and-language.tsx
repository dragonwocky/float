import {
  Button,
  Calendar,
  Locale,
  Pagination,
  theme,
  Segmented,
  Select,
  setTheme,
  Stack,
  Surface,
  Switch,
  type ThemeChoice,
  type Words,
} from "@dragonwocky/float";
import { createSignal, onCleanup } from "solid-js";

// only the words given change; the rest stay English. lang writes dates in the language
const languages: Record<string, Partial<Words>> = {
  en: {},
  fr: {
    lang: "fr",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    previousPage: "Page précédente",
    nextPage: "Page suivante",
    loading: "Chargement",
  },
  de: {
    lang: "de",
    previousMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
    previousPage: "Vorherige Seite",
    nextPage: "Nächste Seite",
    loading: "Wird geladen",
  },
};

// settings that take effect at once, so Switches and a Segmented rather than a form: the theme
// for the whole page, reduced motion on the root, and float's own words in a Locale
export default function ThemeMotionAndLanguage() {
  const [motion, setMotion] = createSignal(
      document.documentElement.classList.contains("reduce-motion"),
    ),
    [lang, setLang] = createSignal("en"),
    [day, setDay] = createSignal<string>(),
    [page, setPage] = createSignal(2),
    reduce = (on: boolean) => {
      setMotion(on);
      document.documentElement.classList.toggle("reduce-motion", on);
    };
  // this page's own setting, so it's left as it was
  onCleanup(() => document.documentElement.classList.remove("reduce-motion"));
  return (
    <Stack orientation="horizontal" gap="group" responsive align="start">
      <Stack gap="group" class="grow basis-64">
        <Segmented
          label="Theme"
          value={theme()}
          setValue={(to) => setTheme(to as ThemeChoice)}
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "system", label: "System" },
          ]}
        />
        <Switch
          label="Reduce motion"
          hint="Menus and dialogs appear without moving."
          checked={motion()}
          setChecked={reduce}
        />
        <Select
          label="Language"
          value={lang()}
          setValue={setLang}
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "de", label: "Deutsch" },
          ]}
        />
      </Stack>
      <Locale value={languages[lang()]}>
        <Surface title="Preview" pad="normal" class="grow basis-64">
          <Stack gap="group">
            <Calendar value={day()} setValue={setDay} />
            <Pagination label="Pages" page={page()} pages={5} setPage={setPage} />
            <Button variant="accent" loading>
              Save
            </Button>
          </Stack>
        </Surface>
      </Locale>
    </Stack>
  );
}
