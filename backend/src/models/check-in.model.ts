import { DataTypes } from "sequelize";
import { sequelize } from "../db/db.js";

export const CheckIn = sequelize.define(
  "CheckIn",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    placeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "check_ins",
    underscored: true,
  },
);
