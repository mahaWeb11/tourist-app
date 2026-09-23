import { Place, PlaceFilters } from "@/types/place";

const API_BASE_URL = "http://localhost:5000/places";

export const fetchPlaces = async (filters?: PlaceFilters): Promise<Place[]> => {
  const queryParams = new URLSearchParams();

  if (filters?.locationId)
    queryParams.append("locationId", filters.locationId.toString());
  if (filters?.maxPrice !== undefined)
    queryParams.append("maxPrice", filters.maxPrice.toString());
  if (filters?.isIndoor !== undefined)
    queryParams.append("isIndoor", filters.isIndoor.toString());
  if (filters?.isAccessible !== undefined)
    queryParams.append("isAccessible", filters.isAccessible.toString());

  const url = `${API_BASE_URL}?${queryParams.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Greska pri dohvacanjuu sa serveraa");
  }

  const result = await response.json();

  return result.data;
};
