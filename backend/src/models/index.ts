import { City } from "./city.model.js";
import { Location } from "./location.model.js";
import { Place } from "./place.model.js";
import { User } from "./user.model.js";
import { CheckIn } from "./check-in.model.js";
import { Tour } from "./tour.model.js";
import { TourItem } from "./tour-item.model.js";
import { setupAssociations } from "./associations.js";

setupAssociations();

export { City, Location, Place, User, CheckIn, Tour, TourItem };
