import { sequelize } from "./db.js";
import { City, Location, Place } from "../models/index.js";
import { PlaceType } from "../enums/place-type.enum.js";

export const seedDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });

    const cityCount = await City.count();
    if (cityCount > 0) {
      console.log("Baza vec ima podatkee");
      return;
    }

    console.log("Popunjava se baza za Sarajevo");

    const sarajevo = await City.create({
      name: "Sarajevo",
      country: "Bosnia and Herzegovina",
    });

    const bascarsija = await Location.create({
      cityId: sarajevo.get("id") as number,
      name: "Baščaršija",
    });

    await Place.bulkCreate([
      {
        locationId: bascarsija.get("id") as number,
        name: "Ćevabdžinica Željo 1",
        type: PlaceType.RESTAURANT,
        description: "Tradicionalni sarajevski ćevapi u samom srcu Baščaršije.",
        imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
        galleryImages: [
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
        ],
        latitude: 43.8597,
        longitude: 18.4312,
        avgPrice: 12.0,
        isIndoor: true,
        isAccessible: true,
        isLocalBusiness: true,
        tags: ["hrana", "ćevapi", "tradicija", "ručak"],
        estimatedDurationMinutes: 45,
        openingTime: "08:00",
        closingTime: "23:00",
        qrCodeToken: "QR_ZELJO_123",
        pointsReward: 20,
      },
      {
        locationId: bascarsija.get("id") as number,
        name: "Gazi Husrev-begova Džamija",
        type: PlaceType.HISTORICAL,
        description: "Najznačajniji osmanski spomenik u BiH iz 16. vijeka.",
        imageUrl:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641",
        galleryImages: [
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641",
        ],
        latitude: 43.8598,
        longitude: 18.4289,
        avgPrice: 3.0,
        isIndoor: false,
        isAccessible: false,
        isLocalBusiness: false,
        tags: ["istorija", "kultura", "arhitektura"],
        estimatedDurationMinutes: 30,
        openingTime: "09:00",
        closingTime: "19:00",
        qrCodeToken: "QR_BEGOVA_456",
        pointsReward: 15,
      },
      {
        locationId: bascarsija.get("id") as number,
        name: "Kazandžijska Ulica",
        type: PlaceType.CRAFT,
        description:
          "Stara zanatlijska ulica poznata po izradi posuđa i džezvi od bakra.",
        imageUrl:
          "https://images.unsplash.com/photo-1572916140766-61b32ae111d6",
        galleryImages: [],
        latitude: 43.8599,
        longitude: 18.4305,
        avgPrice: 0.0,
        isIndoor: false,
        isAccessible: true,
        isLocalBusiness: true,
        tags: ["zanat", "suveniri", "ručni-rad", "lokalno"],
        estimatedDurationMinutes: 20,
        openingTime: "08:00",
        closingTime: "20:00",
        qrCodeToken: "QR_KAZANDZIJE_789",
        pointsReward: 25,
      },
    ]);

    console.log("Baza uspjesno popunjena podacima");
  } catch (error) {
    console.error("Greška pri popunjavanju baze:", error);
  }
};
