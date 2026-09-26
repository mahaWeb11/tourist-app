import { City } from "./city.model.js";
import { Location } from "./location.model.js";
import { Place } from "./place.model.js";
import { User } from "./user.model.js";
import { CheckIn } from "./check-in.model.js";
import { Tour } from "./tour.model.js";
import { TourItem } from "./tour-item.model.js";

export const setupAssociations = () => {
  // City <-> Location (1:N)
  City.hasMany(Location, { foreignKey: "cityId", as: "locations" });
  Location.belongsTo(City, { foreignKey: "cityId", as: "city" });

  // Location <-> Place (1:N)
  Location.hasMany(Place, { foreignKey: "locationId", as: "places" });
  Place.belongsTo(Location, { foreignKey: "locationId", as: "location" });

  // User <-> CheckIn (1:N)
  User.hasMany(CheckIn, { foreignKey: "userId", as: "checkIns" });
  CheckIn.belongsTo(User, { foreignKey: "userId", as: "user" });

  // Place <-> CheckIn (1:N)
  Place.hasMany(CheckIn, { foreignKey: "placeId", as: "checkIns" });
  CheckIn.belongsTo(Place, { foreignKey: "placeId", as: "place" });

  // User <-> Tour (1:N)
  User.hasMany(Tour, { foreignKey: "userId", as: "tours" });
  Tour.belongsTo(User, { foreignKey: "userId", as: "user" });

  City.hasMany(Tour, { foreignKey: "cityId", as: "tours" });
  Tour.belongsTo(City, { foreignKey: "cityId", as: "city" });

  // Tour -> TourItem (1:N)
  Tour.hasMany(TourItem, { foreignKey: "tourId", as: "items" });
  TourItem.belongsTo(Tour, { foreignKey: "tourId", as: "tour" });

  // Place -> TourItem (1:N)
  Place.hasMany(TourItem, { foreignKey: "placeId", as: "tourItems" });
  TourItem.belongsTo(Place, { foreignKey: "placeId", as: "place" });
};
