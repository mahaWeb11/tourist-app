import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/app-error";

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Interna greška na serveru";

  console.error(`[ERROR ${statusCode}]: ${message}`);

  res.status(statusCode).json({
    status: "error",
    statusCode,
    message,
  });
};
