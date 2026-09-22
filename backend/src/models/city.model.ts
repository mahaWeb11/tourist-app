import { sequelize } from "../db/db.js";
import { DataTypes, Sequelize } from "sequelize";

export const City = sequelize.define(
  "City",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: "Bosnia and Herzegovina",
    },
  },
  {
    tableName: "cities",
    underscored: true,
  },
);
