export interface GenerateTourInput {
  budget: number;
  availableHours: number;
  isIndoor?: boolean;
  isAccessible?: boolean;
  locationId?: number;
}

export interface PlaceCatalogItem {
  id: number;
  name: string;
  avgPrice: number;
  isIndoor: boolean;
  isAccessible: boolean;
  location: string;
  description: string;
}
