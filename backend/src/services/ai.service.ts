import { GoogleGenAI, Type, Schema } from "@google/genai";
import { getAllPlacesService } from "./place.service";
import { AppError } from "../utils/app-error";
import { tourResponseSchema } from "../schemas/tour.schema";
import { buildTourPrompt } from "../ai/prompts/tour.promt";
import { GenerateTourInput, PlaceCatalogItem } from "../types/tour.type";

const ai = new GoogleGenAI();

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

  const placesCatalog: PlaceCatalogItem[] = places.map((p: any) => ({
    id: p.id,
    name: p.name,
    avgPrice: p.avgPrice,
    isIndoor: p.isIndoor,
    isAccessible: p.isAccessible,
    location: p.location?.name || "Nepoznato",
    description: p.description,
  }));

  const prompt = buildTourPrompt(input, placesCatalog);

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
