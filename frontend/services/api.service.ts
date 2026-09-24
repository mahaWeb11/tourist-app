import { Place, PlaceFilters } from "@/types/place";
import { City } from "@/types/city";

const API_BASE_URL = "http://localhost:5000";

export const fetchPlaces = async (filters?: PlaceFilters): Promise<Place[]> => {
  const queryParams = new URLSearchParams();

  if (filters?.cityId) queryParams.append("cityId", filters.cityId.toString());
  if (filters?.maxPrice !== undefined)
    queryParams.append("maxPrice", filters.maxPrice.toString());
  if (filters?.isIndoor !== undefined)
    queryParams.append("isIndoor", filters.isIndoor.toString());
  if (filters?.isAccessible !== undefined)
    queryParams.append("isAccessible", filters.isAccessible.toString());

  const response = await fetch(
    `${API_BASE_URL}/places?${queryParams.toString()}`,
  );

  if (!response.ok) {
    throw new Error("Greška pri dohvatanju mjesta sa servera.");
  }

  const result = await response.json();
  return result.data;
};

export const fetchCities = async (): Promise<City[]> => {
  const response = await fetch(`${API_BASE_URL}/cities`);

  if (!response.ok) {
    throw new Error("Greška pri dohvatanju gradovaa");
  }

  const result = await response.json();

  return result.data;
};
