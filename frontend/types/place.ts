import { Location } from "./location";

export interface Place {
  id: number;
  name: string;
  type: string;
  description: string;
  imageUrl: string;
  galleryImages: string[];
  avgPrice: number;
  isIndoor: boolean;
  isAccessible: boolean;
  isLocalBusiness: boolean;
  openingTime: string;
  closingTime: string;
  tags: string[];
  location: Location;
}

export interface PlaceFilters {
  locationId?: number;
  maxPrice?: number;
  isIndoor?: boolean;
  isAccessible?: boolean;
}
