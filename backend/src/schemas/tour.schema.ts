import { Type, Schema } from "@google/genai";

export const tourResponseSchema: Schema = {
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
