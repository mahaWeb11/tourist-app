import { getPlaceById, getAllPlaces } from "../controllers/place.controller";
import { Router } from "express";

const router = Router();

router.get("/", getAllPlaces);

router.get("/:id", getPlaceById);

export default router;
