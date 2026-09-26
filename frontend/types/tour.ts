export interface GenerateTourInput {
  budget: number;
  availableHours: number;
  isIndoor?: boolean;
  isAccessible?: boolean;
  locationId?: number;
}

export interface TourItineraryItem {
  placeId: number;
  placeName: string;
  suggestedTime: string;
  note: string;
}

export interface TourResponse {
  title: string;
  summary: string;
  totalEstimatedCost: number;
  totalDurationMinutes: number;
  itinerary: TourItineraryItem[];
}
