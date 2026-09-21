import express, { Request, Response, Express } from "express";
import cors from "cors";

const app: Express = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ msg: "sve oki doki" });
});

export default app;
