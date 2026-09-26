import { sequelize } from "./db.js";
import { City, Location, Place } from "../models/index.js";
import { PlaceType } from "../enums/place-type.enum.js";

export const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true });

    const cityCount = await City.count();
    if (cityCount > 0) {
      console.log("Baza već ima podatke");
      return;
    }

    console.log(
      "Popunjava se baza za gradove (Sarajevo, Mostar, Travnik, Tuzla)...",
    );

    // 1. SARAJEVO
    const sarajevo = await City.create({
      name: "Sarajevo",
      country: "Bosnia and Herzegovina",
      imageUrl:
        "https://images.unsplash.com/photo-1564429238817-393bd4286b2a?auto=format&fit=crop&w=900&q=80",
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

    // 2. MOSTAR
    const mostar = await City.create({
      name: "Mostar",
      country: "Bosnia and Herzegovina",
      imageUrl:
        "https://images.unsplash.com/photo-1563862872-9c4c3e6e3f24?auto=format&fit=crop&w=900&q=80",
    });

    const stariGradMostar = await Location.create({
      cityId: mostar.get("id") as number,
      name: "Stari Grad Mostar",
    });

    await Place.create({
      locationId: stariGradMostar.get("id") as number,
      name: "Stari Most",
      type: PlaceType.HISTORICAL,
      description:
        "Čuveni kameni most preko rijeke Neretve, UNESCO zaštićeni spomenik.",
      imageUrl: "https://images.unsplash.com/photo-1563862872-9c4c3e6e3f24",
      galleryImages: [],
      latitude: 43.3372,
      longitude: 17.815,
      avgPrice: 0.0,
      isIndoor: false,
      isAccessible: true,
      isLocalBusiness: false,
      tags: ["most", "unesco", "neretva", "pogled"],
      estimatedDurationMinutes: 40,
      openingTime: "00:00",
      closingTime: "23:59",
      qrCodeToken: "QR_STARI_MOST_101",
      pointsReward: 30,
    });

    // 3. TRAVNIK
    const travnik = await City.create({
      name: "Travnik",
      country: "Bosnia and Herzegovina",
      imageUrl:
        "https://images.unsplash.com/photo-1585123388868-1be5f6c6f7a7?auto=format&fit=crop&w=900&q=80",
    });

    const stariGradTravnik = await Location.create({
      cityId: travnik.get("id") as number,
      name: "Stari Grad",
    });

    await Place.create({
      locationId: stariGradTravnik.get("id") as number,
      name: "Tvrđava Stari Grad",
      type: PlaceType.HISTORICAL,
      description:
        "Srednjovjekovna tvrđava sa prelijepim pogledom na vezirski grad Travnik.",
      imageUrl: "https://images.unsplash.com/photo-1585123388868-1be5f6c6f7a7",
      galleryImages: [],
      latitude: 44.2264,
      longitude: 17.6658,
      avgPrice: 5.0,
      isIndoor: false,
      isAccessible: false,
      isLocalBusiness: false,
      tags: ["tvrđava", "pogled", "istorija", "muzej"],
      estimatedDurationMinutes: 60,
      openingTime: "08:00",
      closingTime: "20:00",
      qrCodeToken: "QR_TRAVNIK_TVRDJAVA_202",
      pointsReward: 20,
    });

    // 4. TUZLA
    const tuzla = await City.create({
      name: "Tuzla",
      country: "Bosnia and Herzegovina",
      imageUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    });

    const centarTuzla = await Location.create({
      cityId: tuzla.get("id") as number,
      name: "Centar",
    });

    await Place.bulkCreate([
      {
        locationId: centarTuzla.get("id") as number,
        name: "Panonska Jezera",
        type: PlaceType.NATURE,
        description: "Jedinstvena slana jezera u samom centru grada.",
        imageUrl:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        latitude: 44.5386,
        longitude: 18.6761,
        avgPrice: 6.0,
        isIndoor: false,
        isAccessible: true,
        isLocalBusiness: true,
        estimatedDurationMinutes: 120,
        openingTime: "07:00",
        closingTime: "20:00",
      },
      {
        locationId: centarTuzla.get("id") as number,
        name: "Muzej Istočne Bosne",
        type: PlaceType.MUSEUM,
        description:
          "Bogat istorijski i arheološki muzej sa izložbama o solno-rudarskoj istoriji.",
        imageUrl:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641",
        latitude: 44.539,
        longitude: 18.675,
        avgPrice: 5.0,
        isIndoor: true,
        isAccessible: true,
        isLocalBusiness: true,
        estimatedDurationMinutes: 90,
        openingTime: "08:00",
        closingTime: "17:00",
      },
      {
        locationId: centarTuzla.get("id") as number,
        name: "Gradska Kafana & Restoran",
        type: PlaceType.RESTAURANT,
        description:
          "Ugodan lokalni restoran u centru grada sa tradicionalnom i modernom kuhinjom.",
        imageUrl:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
        latitude: 44.538,
        longitude: 18.677,
        avgPrice: 18.0,
        isIndoor: true,
        isAccessible: true,
        isLocalBusiness: true,
        estimatedDurationMinutes: 60,
        openingTime: "07:00",
        closingTime: "23:00",
      },
    ]);

    console.log("Baza uspješno popunjena podacima za sve gradove!");
  } catch (error) {
    console.error("Greška pri popunjavanju baze:", error);
  }
};
