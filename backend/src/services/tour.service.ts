import { Tour, TourItem, Place, Location, City } from "../models/index.js";
import { AppError } from "../utils/app-error.js";

export interface SaveTourInput {
  cityId: number;
  title: string;
  summary: string;
  totalBudget: number;
  totalDurationMinutes: number;
  isRainAdapted?: boolean;
  itinerary: {
    placeId: number;
    suggestedTime: string;
    note: string;
  }[];
}

export const saveTourService = async (input: SaveTourInput) => {
  const newTour: any = await Tour.create({
    cityId: input.cityId,
    title: input.title,
    summary: input.summary,
    totalBudget: input.totalBudget,
    totalDurationMinutes: input.totalDurationMinutes,
    isRainAdapted: input.isRainAdapted || false,
  });

  const tourItemsData = input.itinerary.map((item, index) => ({
    tourId: newTour.id,
    placeId: item.placeId,
    orderIndex: index + 1,
    suggestedTime: item.suggestedTime,
    note: item.note,
  }));

  await TourItem.bulkCreate(tourItemsData);

  return await getTourByIdService(newTour.id);
};

export const getTourByIdService = async (id: number) => {
  const tour = await Tour.findByPk(id, {
    include: [
      { model: City, as: "city" },
      {
        model: TourItem,
        as: "items",
        include: [
          {
            model: Place,
            as: "place",
            include: [{ model: Location, as: "location" }],
          },
        ],
      },
    ],
    order: [[{ model: TourItem, as: "items" }, "order_index", "ASC"]],
  });

  if (!tour) throw new AppError("Tura nije pronađena", 404);
  return tour;
};

export const getAllToursService = async () => {
  return await Tour.findAll({
    include: [{ model: City, as: "city" }],
    order: [["created_at", "DESC"]],
  });
};
