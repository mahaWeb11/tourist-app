import { Request, Response, NextFunction } from "express";
import { generateTourService } from "../services/ai.service.js";
import { AppError } from "../utils/app-error.js";

export const generateTour = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { budget, availableHours, isIndoor, isAccessible, locationId } =
      req.body;

    if (!budget || !availableHours) {
      throw new AppError(
        "Budžet (budget) i raspoloživo vrijeme (availableHours) su obavezni.",
        400,
      );
    }

    const tour = await generateTourService({
      budget: Number(budget),
      availableHours: Number(availableHours),
      isIndoor: isIndoor !== undefined ? Boolean(isIndoor) : undefined,
      isAccessible:
        isAccessible !== undefined ? Boolean(isAccessible) : undefined,
      locationId: locationId ? Number(locationId) : undefined,
    });

    res.status(200).json({
      status: "success",
      data: tour,
    });
  } catch (error) {
    next(error);
  }
};
