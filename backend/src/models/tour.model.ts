import { DataTypes } from "sequelize";
import { sequelize } from "../db/db.js";

export const Tour = sequelize.define(
  "Tour",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true, // Ostavljamo null za sada dok ne dodamo auth
    },
    cityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    summary: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    totalBudget: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    totalDurationMinutes: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    isRainAdapted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "tours",
    underscored: true,
  },
);
