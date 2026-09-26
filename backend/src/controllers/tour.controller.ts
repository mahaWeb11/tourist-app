import { Request, Response, NextFunction } from "express";
import { generateTourService } from "../services/ai.service.js";
import {
  saveTourService,
  getTourByIdService,
  getAllToursService,
} from "../services/tour.service.js";

export const generateTour = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { budget, availableHours, isIndoor, isAccessible, cityId } = req.body;

    const tour = await generateTourService({
      budget: Number(budget),
      availableHours: Number(availableHours),
      isIndoor: isIndoor !== undefined ? Boolean(isIndoor) : undefined,
      isAccessible:
        isAccessible !== undefined ? Boolean(isAccessible) : undefined,
      cityId: cityId ? Number(cityId) : undefined,
    });

    res.status(200).json({ status: "success", data: tour });
  } catch (error) {
    next(error);
  }
};

export const saveTour = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const savedTour = await saveTourService(req.body);
    res.status(201).json({ status: "success", data: savedTour });
  } catch (error) {
    next(error);
  }
};

export const getTourById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const tour = await getTourByIdService(Number(req.params.id));
    res.status(200).json({ status: "success", data: tour });
  } catch (error) {
    next(error);
  }
};

export const getAllTours = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const tours = await getAllToursService();
    res.status(200).json({ status: "success", data: tours });
  } catch (error) {
    next(error);
  }
};
