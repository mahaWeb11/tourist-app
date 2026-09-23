import { GoogleGenAI, Type, Schema } from "@google/genai";
import { getAllPlacesService } from "./place.service";
import { AppError } from "../utils/app-error";

const ai = new GoogleGenAI();

export interface GenerateTourInput {
  budget: number;
  availableHours: number;
  isIndoor?: boolean;
  isAccessible?: boolean;
  locationId?: number;
}

export const generateTourService = async (input: GenerateTourInput) => {
  const places = await getAllPlacesService({
    maxPrice: input.budget,
    isIndoor: input.isIndoor,
    isAccessible: input.isAccessible,
    locationId: input.locationId,
  });

  if (!places || places.length === 0)
    throw new AppError(
      "Nema dostupnih mjesta u bazi koja odgovaraju navedenim kriterijimaa",
      404,
    );

  const placesCatalog = places.map((p: any) => ({
    id: p.id,
    name: p.name,
    avgPrice: p.avgPrice,
    isIndoor: p.isIndoor,
    isAccessible: p.isAccessible,
    location: p.location?.name || "Nepoznato",
    description: p.description,
  }));

  const tourResponseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "Kreativan i privlačan naziv ture",
      },
      summary: {
        type: Type.STRING,
        description: "Kratak opis i obrazloženje rute",
      },
      totalEstimatedCost: {
        type: Type.NUMBER,
        description: "Ukupna procijenjena cijena u KM",
      },
      totalDurationMinutes: {
        type: Type.NUMBER,
        description: "Ukupno trajanje rute u minutama",
      },
      itinerary: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            placeId: { type: Type.INTEGER },
            placeName: { type: Type.STRING },
            suggestedTime: {
              type: Type.STRING,
              description: "Npr. 10:00 - 11:00",
            },
            note: {
              type: Type.STRING,
              description: "Preporuka ili savjet za ovu lokaciju",
            },
          },
          required: ["placeId", "placeName", "suggestedTime", "note"],
        },
      },
    },
    required: [
      "title",
      "summary",
      "totalEstimatedCost",
      "totalDurationMinutes",
      "itinerary",
    ],
  };

  const prompt = `
    Djeluješ ako iskusni lokalni turistički vodič i planer tura.
    
    KORISNIČKI ZAHTJEV:
    - Maksimalni budžet: ${input.budget} KM
    - Slobodno vrijeme: ${input.availableHours} sati (${input.availableHours * 60} minuta)
    - Natkriven/Unutrašnji prostor: ${input.isIndoor ? "OBAVEZNO" : "Nije obavezno"}
    - Prilagođeno kolicima: ${input.isAccessible ? "OBAVEZNO" : "Nije obavezno"}

    KATALOG DOSTUPNIH MJESTA IZ BAZE:
    ${JSON.stringify(placesCatalog, null, 2)}

    PRAVILA:
    1. Koristi ISKLJUČIVO lokacije i njihove ID-eve iz priloženog kataloga.
    2. Zbir avgPrice izabranih mjesta NE SMIJE preći ${input.budget} KM.
    3. Složi lokacije po logičnom redoslijedu i dodaj korisne savjete.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: tourResponseSchema,
      temperature: 0.2,
    },
  });

  if (!response.text) {
    throw new AppError("AI nije uspio generisati rutu. Pokušajte ponovo.", 500);
  }

  return JSON.parse(response.text);
};
