import { sequelize } from "../db/db.js";
import { DataTypes, Sequelize } from "sequelize";

export const Location = sequelize.define(
  "Location",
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
    cityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "locations",
    underscored: true,
  },
);
