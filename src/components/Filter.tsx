// Steg 2 · Kontrollerade inputs: värdet i fältet kommer från state (props), inte från webbläsaren.
// UPPGIFT: Bygg ett <form className="filter" aria-label="Filtrera prylar" onSubmit={(e) => e.preventDefault()}> med:
//   - <label>Sök <input type="text" ...></label>             → onChange: onChange({ ...filter, sok: e.target.value })
//   - <label>Kategori <select> med <option value="Alla">Alla</option> och en <option> per kategori (map + key)</select></label>
//   - <label>Max pris per dag <input type="number" min={0} ...></label>
//        värde: filter.maxPris ?? ""     ändring: tom text = null, annars Number(text)
//   - <label className="filter__check"><input type="checkbox" checked={...}> Bara lediga</label>   (använd e.target.checked)
//   - <button type="button"> Rensa filter </button>          → onChange(tomtFilter)
// Varje input ska ha value (eller checked) från filter, och onChange som anropar onChange med ett NYTT objekt.
// Typer: ChangeEvent<HTMLInputElement> och ChangeEvent<HTMLSelectElement> (importera type ChangeEvent från react).
import type { Filter as FilterTyp } from "../types.ts";
import { tomtFilter } from "../utils/filter.ts";
import { kategorier } from "../data/kategorier.ts";

type FilterProps = {
  filter: FilterTyp;
  onChange: (filter: FilterTyp) => void;
};

export default function Filter({ filter, onChange }: FilterProps) {
  return (
    <form
      className="filter"
      aria-label="Filtrera prylar"
      onSubmit={(e) => e.preventDefault()}
    >
      <label>
        Sök
        <input
          value={filter.sok}
          type="text"
          onChange={(e) => onChange({ ...filter, sok: e.target.value })}
        />
      </label>
      <label>
        Kategori
        <select
          value={filter.kategori}
          onChange={(e) =>
            onChange({
              ...filter,
              kategori: e.target.value as FilterTyp["kategori"],
            })
          }
        >
          <option value="Alla">Alla</option>
          {kategorier.map((kategori) => (
            <option key={kategori} value={kategori}>
              {kategori}
            </option>
          ))}
        </select>
      </label>
      <label>
        Max pris per dag
        <input
          type="number"
          min={0}
          value={filter.maxPris === null ? 0 : filter.maxPris}
          onChange={(e) =>
            onChange({
              ...filter,
              maxPris:
                e.target.value === "" || e.target.value === "0"
                  ? null
                  : Number(e.target.value),
            })
          }
        />
      </label>
      <label className="filter__check">
        <input
          type="checkbox"
          checked={filter.baraLediga}
          onChange={(e) =>
            onChange({
              ...filter,
              baraLediga: e.target.checked,
            })
          }
        />
        Bara lediga
      </label>
      <button type="button" onClick={() => onChange(tomtFilter)}>
        Rensa filter
      </button>
    </form>
  );
}
