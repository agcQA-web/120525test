"use client";

import { Star } from "lucide-react";
import { ImageCarousel } from "./ImageCarousel";
import { FavoriteButton } from "./FavoriteButton";
import { Property } from "@/types/property";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  onFavoriteToggle?: (propertyId: string, isFavorited: boolean) => void;
  onClick?: (propertyId: string) => void;
  className?: string;
}

export function PropertyCard({
  property,
  onFavoriteToggle,
  onClick,
  className,
}: PropertyCardProps) {
  const handleCardClick = () => {
    onClick?.(property.id);
  };

  const handleFavoriteToggle = (isFavorited: boolean) => {
    onFavoriteToggle?.(property.id, isFavorited);
  };

  return (
    <div
      onClick={handleCardClick}
      className={cn(
        "group cursor-pointer transition-all duration-300 hover:scale-[1.02]",
        className
      )}
    >
      {/* Image Carousel with Favorite Button */}
      <div className="relative mb-3 shadow-sm group-hover:shadow-lg transition-shadow duration-300 rounded-xl">
        <ImageCarousel images={property.images} alt={property.title} />
        <FavoriteButton
          initialFavorited={property.isFavorited}
          onToggle={handleFavoriteToggle}
        />
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        {/* Location and Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-base text-foreground truncate flex-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-current text-foreground" />
            <span className="text-sm font-medium text-foreground">
              {property.rating.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground">
              ({property.reviewCount})
            </span>
          </div>
        </div>

        {/* Available Dates */}
        <p className="text-sm text-muted-foreground">{property.availableDates}</p>

        {/* Price */}
        <div className="pt-1">
          <span className="font-semibold text-base text-foreground">
            ${property.pricePerNight}
          </span>
          <span className="text-sm text-muted-foreground"> night</span>
        </div>
      </div>
    </div>
  );
}
