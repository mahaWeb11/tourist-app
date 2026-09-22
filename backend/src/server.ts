import dotenv from "dotenv";
import app from "./app.js";
import { sequelize } from "./db/db.js";
import { seedDatabase } from "./db/seed.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("database connecteddd");

    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  } catch (error) {
    console.error("error");
    process.exit(1);
  }
};

startServer();
