import { Router } from "express";
import { generateTour } from "../controllers/tour.controller.js";

const router = Router();

router.post("/generate", generateTour);

export default router;
