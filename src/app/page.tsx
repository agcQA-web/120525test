"use client";

import { PropertyCard } from "@/components/PropertyCard";
import { mockProperties } from "@/data/mockProperties";

export default function Page() {
  const handleFavoriteToggle = (propertyId: string, isFavorited: boolean) => {
    console.log(`Property ${propertyId} favorited: ${isFavorited}`);
    // In a real app, this would update the backend/state management
  };

  const handlePropertyClick = (propertyId: string) => {
    console.log(`Navigating to property ${propertyId}`);
    // In a real app, this would navigate to the property detail page
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Property Listings</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onFavoriteToggle={handleFavoriteToggle}
              onClick={handlePropertyClick}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
