export interface Property {
  id: string;
  title: string;
  location: string;
  images: string[];
  rating: number;
  reviewCount: number;
  availableDates: string;
  pricePerNight: number;
  isFavorited?: boolean;
}
