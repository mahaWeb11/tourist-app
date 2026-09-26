import { Router } from "express";
import {
  generateTour,
  saveTour,
  getTourById,
  getAllTours,
} from "../controllers/tour.controller.js";

const router = Router();

router.post("/generate", generateTour);
router.post("/save", saveTour);
router.get("/", getAllTours);
router.get("/:id", getTourById);

export default router;
