import { Request, Response, NextFunction } from "express";
import {
  getPlaceByIdService,
  getAllPlacesService,
} from "../services/place.service";
import { AppError } from "../utils/app-error";

export const getAllPlaces = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { locationId, maxPrice, isIndoor, isAccessible } = req.query;

    const filters = {
      locationId: locationId ? Number(locationId) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      isIndoor: isIndoor !== undefined ? isIndoor === "true" : undefined,
      isAccessible:
        isAccessible !== undefined ? isAccessible === "true" : undefined,
    };

    const places = await getAllPlacesService(filters);

    res.status(200).json({
      status: "success",
      results: places.length,
      data: places,
    });
  } catch (error) {
    next(error);
  }
};

export const getPlaceById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    const place = await getPlaceByIdService(id);

    if (!place) throw new AppError("Ne postoji mjesta sa ovim id", 404);

    res.status(200).json({
      status: "success",
      data: place,
    });
  } catch (error) {
    next(error);
  }
};
