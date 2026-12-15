// Steg 1 · Härledd data: lista ut resultatet av filtret varje gång, lagra det inte.
import type { Filter, Pryl } from "../types.ts";

// Ett filter som inte filtrerar bort något. Används som startvärde och vid "Rensa filter".
export const tomtFilter: Filter = {
  sok: "",
  kategori: "Alla",
  baraLediga: false,
  maxPris: null,
};

// UPPGIFT: Returnera de prylar som matchar ALLA delar av filtret (tips: prylar.filter(...)):
//   - namn: innehåller söktexten, oavsett stor/liten bokstav (tips: toLowerCase och includes). Tom text matchar allt.
//   - kategori: "Alla" matchar alla, annars måste kategorin vara samma
//   - baraLediga: om true, visa bara prylar där ledig är true
//   - maxPris: null = ingen gräns, annars prisPerDag <= maxPris
export function filtreraPrylar(prylar: Pryl[], filter: Filter): Pryl[] {
  const newPrylar: Pryl[] = [];

  for (let i = 0; i < prylar.length; i++) {
    const pryl = prylar[i];

    const simpleName = pryl.namn.toLocaleLowerCase().trim();
    const simpleSok = filter.sok.toLocaleLowerCase().trim();

    if (
      simpleName.includes(simpleSok) &&
      (filter.kategori === "Alla" || pryl.kategori === filter.kategori) &&
      (filter.baraLediga === false || pryl.ledig === true) &&
      (filter.maxPris === null || pryl.prisPerDag <= filter.maxPris)
    ) {
      newPrylar.push(pryl);
    }
  }

  return newPrylar;
}
