import { Button, DateInput, Locale, Pagination, Stack } from "@dragonwocky/float";
import { createSignal } from "solid-js";

// only what's given changes; the rest stays English. lang writes the dates in French
export default function AnotherLanguage() {
  const [day, setDay] = createSignal<string>(),
    [page, setPage] = createSignal(2);
  return (
    <Locale
      value={{
        lang: "fr",
        anyDate: "N'importe quelle date",
        clearDate: "Effacer la date",
        previousMonth: "Mois précédent",
        nextMonth: "Mois suivant",
        previousPage: "Page précédente",
        nextPage: "Page suivante",
        loading: "Chargement",
      }}
    >
      <Stack gap="group" class="max-w-sm">
        <DateInput label="Livraison" value={day()} setValue={setDay} />
        <Pagination label="Pages de résultats" page={page()} pages={5} setPage={setPage} />
        <Button variant="secondary" loading>
          Enregistrer
        </Button>
      </Stack>
    </Locale>
  );
}
