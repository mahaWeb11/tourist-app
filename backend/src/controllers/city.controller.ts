import { Request, Response, NextFunction } from "express";
import {
  getAllCitiesService,
  getCityByIdService,
} from "../services/city.service";
import { AppError } from "../utils/app-error";

export const getAllCities = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cities = await getAllCitiesService();

    res.status(200).json({
      status: "success",
      data: cities,
    });
  } catch (error) {
    next(error);
  }
};

export const getCityById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    const city = await getCityByIdService(id);

    if (!city) throw new AppError("City with this id doesnt exist");

    res.status(200).json({
      status: "success",
      data: city,
    });
  } catch (error) {
    next(error);
  }
};
