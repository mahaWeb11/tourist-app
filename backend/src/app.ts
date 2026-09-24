import express, { Request, Response, Express } from "express";
import cors from "cors";
import { AppError } from "./utils/app-error";
import { errorHandler } from "./middleware/error.middleware";
import placeRouter from "../src/routes/place.route";
import tourRouter from "../src/routes/tour.route";
import cityRouter from "../src/routes/city.route";

const app: Express = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ msg: "sve oki doki" });
});

app.use("/places", placeRouter);
app.use("/tours", tourRouter);
app.use("/cities", cityRouter);

app.use((req, res, next) => {
  next(new AppError(`Ruta ${req.originalUrl} ne postoji na serveruuu.`, 404));
});

app.use(errorHandler);

export default app;
