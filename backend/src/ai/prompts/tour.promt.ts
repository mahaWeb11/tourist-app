import { GenerateTourInput, PlaceCatalogItem } from "../../types/tour.type.js";

export const buildTourPrompt = (
  input: GenerateTourInput,
  catalog: PlaceCatalogItem[],
): string => {
  return `
    Djeluješ kao iskusni lokalni turistički vodič i planer tura.
    
    KORISNIČKI ZAHTJEV:
    - Maksimalni budžet: ${input.budget} KM
    - Slobodno vrijeme na raspolaganju: ${input.availableHours} sati (${input.availableHours * 60} minuta)
    - Natkriven/Unutrašnji prostor: ${input.isIndoor ? "OBAVEZNO" : "Nije obavezno"}
    - Prilagođeno kolicima: ${input.isAccessible ? "OBAVEZNO" : "Nije obavezno"}

    KATALOG DOSTUPNIH MJESTA IZ BAZE:
    ${JSON.stringify(catalog, null, 2)}

    PRAVILA:
    1. Koristi ISKLJUČIVO lokacije i njihove ID-eve iz priloženog kataloga.
    2. Zbir avgPrice izabranih mjesta NE SMIJE preći ${input.budget} KM.
    3. POPUNI DATO VRIJEME: Odaberi dovoljan broj mjesta iz kataloga tako da ukupno trajanje ture (u minutama) bude što bliže ${input.availableHours * 60} minuta. Nemoj vratiti samo jedno mjesto ako u katalogu ima još odgovarajućih opcija!
    4. Složi lokacije po logičnom hronološkom redoslijedu i dodaj korisne savjete.
  `;
};
