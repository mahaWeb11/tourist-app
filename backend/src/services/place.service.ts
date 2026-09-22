import { City, Place, Location } from "../models/index.js";
import { Op } from "sequelize";

export interface PlaceFilters {
  locationId?: number;
  maxPrice?: number;
  isIndoor?: boolean;
  isAccessible?: boolean;
}

export const getAllPlacesService = async (filters?: PlaceFilters) => {
  const whereCondition: any = {};

  if (filters?.locationId) whereCondition.locationId = filters.locationId;

  if (filters?.maxPrice !== undefined)
    whereCondition.avgPrice = { [Op.lte]: filters.maxPrice };

  if (filters?.isIndoor !== undefined)
    whereCondition.isIndoor = filters.isIndoor;

  if (filters?.isAccessible !== undefined)
    whereCondition.isAccessible = filters.isAccessible;

  return await Place.findAll({
    where: whereCondition,
    include: [
      {
        model: Location,
        as: "location",
        include: [{ model: City, as: "city" }],
      },
    ],
  });
};

export const getPlaceByIdService = async (id: number) => {
  return await Place.findByPk(id, {
    include: [
      {
        model: Location,
        as: "location",
        include: [{ model: City, as: "city" }],
      },
    ],
  });
};
