import { DataTypes } from "sequelize";
import { sequelize } from "../db/db.js";
import { PlaceType } from "../enums/place-type.enum.js";

export const Place = sequelize.define(
  "Place",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(...Object.values(PlaceType)),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    galleryImages: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: false,
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: false,
    },
    avgPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    isIndoor: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    isAccessible: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    isLocalBusiness: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    qrCodeToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    pointsReward: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 10,
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
    },
    estimatedDurationMinutes: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 30,
    },
    openingTime: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    closingTime: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    locationId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "places",
    underscored: true,
  },
);
